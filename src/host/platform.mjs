/**
 * src/host/platform.mjs
 * OS-specific adapters for macOS, Windows, and Linux:
 *  - Discovers Antigravity's DevToolsActivePort (both port and Browser WebSocket secret path).
 *  - Registers non-admin background autostart (macOS LaunchAgent / Windows Startup UTF-16LE VBS / Linux systemd).
 *  - Creates native launcher shortcuts with --remote-debugging-port=0 (OneDrive-Desktop & UTF-16LE safe on Windows).
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { spawn, spawnSync } from 'node:child_process';
import { PROJECT_DIR } from '../core/bundle.mjs';

export const PID_FILE = path.join(os.tmpdir(), 'agzh-watcher.pid');
export const LAUNCHD_ID = 'io.github.rogueai2077.agzh';
const WATCHER_ENTRY = path.join(PROJECT_DIR, 'src', 'host', 'browser-cdp.mjs');

const EDITIONS = [
  { key: 'stable', name: 'Antigravity', bundleId: 'com.google.antigravity', winFolder: 'antigravity', winBin: 'Antigravity.exe' },
  { key: 'insiders', name: 'Antigravity - Insiders', bundleId: 'com.google.antigravity.insiders', winFolder: 'antigravity-insiders', winBin: 'Antigravity - Insiders.exe' },
  { key: 'ide', name: 'Antigravity IDE', bundleId: 'com.google.antigravity.ide', winFolder: 'Antigravity IDE', winBin: 'Antigravity IDE.exe' }
];

/**
 * Encodes a PowerShell script as UTF-16LE Base64 for `powershell.exe -EncodedCommand`.
 * Immune to Windows codepage (CP936/ANSI), spaces, quotes, parentheses, and CJK folder paths.
 */
export function encodePowerShellCommand(psScript) {
  return Buffer.from(String(psScript || ''), 'utf16le').toString('base64');
}

export function runPowerShellEncoded(psScript, timeout = 8000) {
  const encoded = encodePowerShellCommand(psScript);
  return spawnSync(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', encoded],
    { encoding: 'utf8', windowsHide: true, timeout }
  );
}

/**
 * Writes a VBScript file in UTF-16LE with BOM + CRLF line endings.
 * Required by Windows Script Host (`wscript.exe`), which does NOT parse UTF-8 and otherwise
 * corrupts non-ASCII CJK usernames or folder paths.
 */
export function formatUtf16LeVbsBuffer(vbsLinesOrText) {
  const body = Array.isArray(vbsLinesOrText) ? vbsLinesOrText.join('\r\n') : String(vbsLinesOrText || '').replace(/\r?\n/g, '\r\n');
  return Buffer.from(`\uFEFF${body}\r\n`, 'utf16le');
}

export function resolveWindowsSpecialFolder(folderName, fallbackPath) {
  if (process.platform !== 'win32') return fallbackPath;
  try {
    const res = runPowerShellEncoded(
      `[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; [Environment]::GetFolderPath('${folderName}')`,
      4000
    );
    const out = (res.stdout || '').trim();
    if (out && fs.existsSync(out)) return out;
  } catch {}
  return fallbackPath;
}

export function locateInstallations({ platform = process.platform, homeDir = os.homedir(), env = process.env } = {}) {
  const pMod = platform === 'win32' ? path.win32 : path;

  return EDITIONS.map((ed) => {
    let dataDir = '';
    let appPath = '';

    if (platform === 'darwin') {
      dataDir = pMod.join(homeDir, 'Library', 'Application Support', ed.name);
      const candidates = [
        pMod.join('/Applications', `${ed.name}.app`),
        pMod.join(homeDir, 'Applications', `${ed.name}.app`)
      ];
      appPath = candidates.find((p) => fs.existsSync(p)) || '';
    } else if (platform === 'win32') {
      const roaming = (platform === process.platform && env.APPDATA) || pMod.join(homeDir, 'AppData', 'Roaming');
      const local = (platform === process.platform && env.LOCALAPPDATA) || pMod.join(homeDir, 'AppData', 'Local');
      const prog = (platform === process.platform && env.ProgramFiles) || 'C:\\Program Files';
      const prog86 = (platform === process.platform && env['ProgramFiles(x86)']) || 'C:\\Program Files (x86)';
      dataDir = pMod.join(roaming, ed.name);
      const bins = [
        pMod.join(local, 'Programs', ed.winFolder, ed.winBin),
        pMod.join(local, 'Programs', ed.name, ed.winBin),
        pMod.join(local, ed.winFolder, ed.winBin),
        pMod.join(local, ed.name, ed.winBin),
        pMod.join(prog, ed.winFolder, ed.winBin),
        pMod.join(prog, ed.name, ed.winBin),
        pMod.join(prog86, ed.winFolder, ed.winBin),
        pMod.join(prog86, ed.name, ed.winBin)
      ];
      appPath = bins.find((p) => fs.existsSync(p)) || '';
    } else {
      const cfgHome = env.XDG_CONFIG_HOME || pMod.join(homeDir, '.config');
      dataDir = pMod.join(cfgHome, ed.name);
      const slug = ed.key === 'ide' ? 'antigravity-ide' : ed.key === 'insiders' ? 'antigravity-insiders' : 'antigravity';
      appPath = [`/usr/bin/${slug}`, `/usr/local/bin/${slug}`].find((p) => fs.existsSync(p)) || '';
    }

    const activePortFile = pMod.join(dataDir, 'DevToolsActivePort');
    return {
      key: ed.key,
      name: ed.name,
      bundleId: ed.bundleId,
      winBin: ed.winBin,
      appPath,
      dataDir,
      activePortFile,
      present: Boolean(appPath || fs.existsSync(dataDir))
    };
  });
}

/**
 * Parses Chromium's two-line DevToolsActivePort file (LF and Windows CRLF safe):
 *   Line 1: TCP port
 *   Line 2: Browser WebSocket path (/devtools/browser/<uuid>)
 */
export function readBrowserEndpoint(activePortFile) {
  try {
    if (!activePortFile || !fs.existsSync(activePortFile)) return null;
    const lines = fs.readFileSync(activePortFile, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    const port = Number.parseInt(lines[0] || '', 10);
    if (!Number.isInteger(port) || port <= 0 || port > 65535) return null;
    const wsPath = lines[1] && lines[1].startsWith('/') ? lines[1] : '/devtools/browser';
    return {
      port,
      wsPath,
      wsUrl: `ws://127.0.0.1:${port}${wsPath}`
    };
  } catch {
    return null;
  }
}

export function getActiveWatcherPid() {
  try {
    if (!fs.existsSync(PID_FILE)) return 0;
    const pid = Number.parseInt(fs.readFileSync(PID_FILE, 'utf8').trim(), 10);
    if (!pid || pid <= 0) return 0;
    process.kill(pid, 0);
    return pid;
  } catch {
    return 0;
  }
}

export function stopWatcherProcess() {
  const pid = getActiveWatcherPid();
  if (pid > 0) {
    try {
      process.kill(pid, 'SIGTERM');
    } catch {}
  }
  try {
    if (fs.existsSync(PID_FILE)) fs.unlinkSync(PID_FILE);
  } catch {}
  return pid;
}

/**
 * Gentle cold-boot helper for macOS & Windows when user clicks the bare app icon
 * within the first 12 seconds of startup without --remote-debugging-port.
 */
const seenBarePids = new Set();
export async function maybeEnablePortOnFreshLaunch(installations) {
  const stable = installations.find((i) => i.key === 'stable' && i.present && i.appPath);
  if (!stable || readBrowserEndpoint(stable.activePortFile)) return false;

  if (process.platform === 'darwin') {
    const pgrep = spawnSync('pgrep', ['-x', 'Antigravity'], { encoding: 'utf8', timeout: 1500 });
    if (pgrep.status !== 0 || !pgrep.stdout.trim()) return false;

    for (const rawPid of pgrep.stdout.trim().split(/\s+/)) {
      const pid = Number.parseInt(rawPid, 10);
      if (!pid || seenBarePids.has(pid)) continue;

      const info = spawnSync('ps', ['-p', String(pid), '-o', 'lstart=,args='], { encoding: 'utf8', timeout: 1500 });
      if (info.status !== 0 || !info.stdout.trim()) continue;
      const text = info.stdout.trim();
      if (text.includes('--type=') || text.includes('--remote-debugging-port')) {
        seenBarePids.add(pid);
        continue;
      }

      const parts = text.split(/\s+/);
      if (parts.length < 6) continue;
      const startedMs = Date.parse(parts.slice(0, 5).join(' '));
      if (!Number.isFinite(startedMs) || Date.now() - startedMs > 12000) {
        seenBarePids.add(pid);
        continue;
      }

      seenBarePids.add(pid);
      try {
        process.kill(pid, 'SIGTERM');
      } catch {
        return false;
      }
      for (let step = 0; step < 20; step++) {
        await sleep(100);
        try {
          process.kill(pid, 0);
        } catch {
          spawnSync('/usr/bin/open', ['-a', stable.appPath, '--args', '--remote-debugging-port=0'], { stdio: 'ignore' });
          return true;
        }
      }
    }
    return false;
  }

  if (process.platform === 'win32') {
    const ps = `
      [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
      $procs = Get-CimInstance Win32_Process -Filter "Name='${stable.winBin}'" -ErrorAction SilentlyContinue
      foreach ($p in $procs) {
        $cmd = [string]$p.CommandLine
        if ($cmd -match '--type=' -or $cmd -match '--remote-debugging-port') { continue }
        $ageSec = ((Get-Date) - $p.CreationDate).TotalSeconds
        Write-Output "$($p.ProcessId)|$ageSec"
      }
    `;
    const res = runPowerShellEncoded(ps, 3500);
    if (res.status !== 0 || !res.stdout?.trim()) return false;

    for (const line of res.stdout.trim().split(/\r?\n/)) {
      const [pidStr, ageStr] = line.trim().split('|');
      const pid = Number.parseInt(pidStr || '', 10);
      const ageSec = Number.parseFloat(ageStr || '999');
      if (!pid || seenBarePids.has(pid)) continue;
      seenBarePids.add(pid);
      if (!Number.isFinite(ageSec) || ageSec > 14) continue;

      spawnSync('taskkill.exe', ['/PID', String(pid)], { windowsHide: true, stdio: 'ignore' });
      for (let step = 0; step < 25; step++) {
        await sleep(120);
        try {
          process.kill(pid, 0);
        } catch {
          const child = spawn(stable.appPath, ['--remote-debugging-port=0'], {
            detached: true,
            windowsHide: false,
            stdio: 'ignore'
          });
          child.unref();
          return true;
        }
      }
    }
  }

  return false;
}

export function buildDesktopLaunchers({ homeDir = os.homedir() } = {}) {
  const created = [];
  const installs = locateInstallations({ homeDir }).filter((i) => i.present && i.appPath);

  if (process.platform === 'darwin') {
    const userApps = path.join(homeDir, 'Applications');
    fs.mkdirSync(userApps, { recursive: true });

    for (const item of installs) {
      // Remove legacy v1.0 Chinese-only launcher name if upgrading
      const legacyApp = path.join(userApps, `${item.name} 中文版.app`);
      try {
        if (fs.existsSync(legacyApp)) fs.rmSync(legacyApp, { recursive: true, force: true });
      } catch {}

      const appDir = path.join(userApps, `${item.name} (Localized).app`);
      const macOsDir = path.join(appDir, 'Contents', 'MacOS');
      const resDir = path.join(appDir, 'Contents', 'Resources');
      fs.mkdirSync(macOsDir, { recursive: true });
      fs.mkdirSync(resDir, { recursive: true });

      const officialIcon = path.join(item.appPath, 'Contents', 'Resources', 'icon.icns');
      if (fs.existsSync(officialIcon)) {
        try {
          fs.copyFileSync(officialIcon, path.join(resDir, 'icon.icns'));
        } catch {}
      }

      const runner = path.join(macOsDir, 'run-agzh');
      fs.writeFileSync(
        runner,
        `#!/bin/sh\nexec /usr/bin/open -a "${item.appPath}" --args --remote-debugging-port=0 "$@"\n`,
        { mode: 0o755 }
      );
      fs.chmodSync(runner, 0o755);

      const plist = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
        '<plist version="1.0"><dict>',
        `  <key>CFBundleName</key><string>${item.name} (Localized)</string>`,
        `  <key>CFBundleDisplayName</key><string>${item.name} (Localized)</string>`,
        `  <key>CFBundleIdentifier</key><string>${LAUNCHD_ID}.launcher.${item.key}</string>`,
        '  <key>CFBundlePackageType</key><string>APPL</string>',
        '  <key>CFBundleExecutable</key><string>run-agzh</string>',
        '  <key>CFBundleIconFile</key><string>icon.icns</string>',
        '</dict></plist>\n'
      ].join('\n');
      fs.writeFileSync(path.join(appDir, 'Contents', 'Info.plist'), plist, 'utf8');
      created.push(appDir);
    }
  } else if (process.platform === 'win32') {
    const desktopDir = resolveWindowsSpecialFolder('Desktop', path.win32.join(homeDir, 'Desktop'));
    const programsDir = resolveWindowsSpecialFolder(
      'Programs',
      path.win32.join(process.env.APPDATA || path.win32.join(homeDir, 'AppData', 'Roaming'), 'Microsoft', 'Windows', 'Start Menu', 'Programs')
    );

    for (const item of installs) {
      const legacyLnk = path.win32.join(desktopDir, `${item.name} (中文).lnk`);
      try {
        if (fs.existsSync(legacyLnk)) fs.unlinkSync(legacyLnk);
      } catch {}

      const locLnk = path.win32.join(desktopDir, `${item.name} (Localized).lnk`);
      const esc = (s) => String(s).replace(/'/g, "''");
      const ps = `
        [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
        $sh = New-Object -ComObject WScript.Shell
        $sc = $sh.CreateShortcut('${esc(locLnk)}')
        $sc.TargetPath = '${esc(item.appPath)}'
        $sc.WorkingDirectory = Split-Path -Parent '${esc(item.appPath)}'
        $sc.Arguments = '--remote-debugging-port=0'
        $sc.IconLocation = '${esc(item.appPath)},0'
        $sc.Save()

        # Also update existing user-writable Desktop / Start Menu shortcuts so normal icon clicks work seamlessly
        $dirs = @('${esc(desktopDir)}', '${esc(programsDir)}')
        foreach ($d in $dirs) {
          if (-not (Test-Path -LiteralPath $d)) { continue }
          Get-ChildItem -LiteralPath $d -Filter '*.lnk' -Recurse -ErrorAction SilentlyContinue | ForEach-Object {
            try {
              $s = $sh.CreateShortcut($_.FullName)
              if ($s.TargetPath -ieq '${esc(item.appPath)}' -and ([string]$s.Arguments -notmatch '--remote-debugging-port')) {
                $s.Arguments = (([string]$s.Arguments) + ' --remote-debugging-port=0').Trim()
                $s.Save()
              }
            } catch {}
          }
        }
      `;
      try {
        runPowerShellEncoded(ps, 8000);
        if (fs.existsSync(locLnk)) created.push(locLnk);
      } catch {}
    }
  }
  return created;
}

export function clearDesktopLaunchers({ homeDir = os.homedir() } = {}) {
  if (process.platform === 'darwin') {
    for (const ed of EDITIONS) {
      for (const suffix of [' (Localized).app', ' 中文版.app']) {
        const p = path.join(homeDir, 'Applications', `${ed.name}${suffix}`);
        try {
          if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
        } catch {}
      }
    }
  } else if (process.platform === 'win32') {
    const desktopDir = resolveWindowsSpecialFolder('Desktop', path.win32.join(homeDir, 'Desktop'));
    const programsDir = resolveWindowsSpecialFolder(
      'Programs',
      path.win32.join(process.env.APPDATA || path.win32.join(homeDir, 'AppData', 'Roaming'), 'Microsoft', 'Windows', 'Start Menu', 'Programs')
    );

    for (const ed of EDITIONS) {
      for (const base of [desktopDir, path.win32.join(homeDir, 'Desktop')]) {
        for (const suffix of [' (Localized).lnk', ' (中文).lnk']) {
          const p = path.win32.join(base, `${ed.name}${suffix}`);
          try {
            if (fs.existsSync(p)) fs.unlinkSync(p);
          } catch {}
        }
      }
    }

    const esc = (s) => String(s).replace(/'/g, "''");
    const psClean = `
      $sh = New-Object -ComObject WScript.Shell
      $dirs = @('${esc(desktopDir)}', '${esc(programsDir)}')
      foreach ($d in $dirs) {
        if (-not (Test-Path -LiteralPath $d)) { continue }
        Get-ChildItem -LiteralPath $d -Filter '*Antigravity*.lnk' -Recurse -ErrorAction SilentlyContinue | ForEach-Object {
          try {
            $s = $sh.CreateShortcut($_.FullName)
            if ([string]$s.Arguments -match '--remote-debugging-port=0') {
              $s.Arguments = ([string]$s.Arguments -replace '\\s*--remote-debugging-port=0', '').Trim()
              $s.Save()
            }
          } catch {}
        }
      }
    `;
    try {
      runPowerShellEncoded(psClean, 6000);
    } catch {}
  }
}

export function registerAutostart(enable = true, { homeDir = os.homedir() } = {}) {
  if (process.platform === 'darwin') {
    const dir = path.join(homeDir, 'Library', 'LaunchAgents');
    const plistFile = path.join(dir, `${LAUNCHD_ID}.plist`);
    const uid = typeof process.getuid === 'function' ? process.getuid() : 501;

    if (!enable) {
      spawnSync('launchctl', ['bootout', `gui/${uid}/${LAUNCHD_ID}`], { stdio: 'ignore' });
      try {
        if (fs.existsSync(plistFile)) fs.unlinkSync(plistFile);
      } catch {}
      return plistFile;
    }

    fs.mkdirSync(dir, { recursive: true });
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
      '<plist version="1.0"><dict>',
      `  <key>Label</key><string>${LAUNCHD_ID}</string>`,
      '  <key>ProgramArguments</key><array>',
      `    <string>${process.execPath}</string>`,
      '    <string>--disable-warning=ExperimentalWarning</string>',
      `    <string>${WATCHER_ENTRY}</string>`,
      '  </array>',
      '  <key>RunAtLoad</key><true/>',
      '  <key>KeepAlive</key><true/>',
      `  <key>StandardOutPath</key><string>${path.join(os.tmpdir(), 'agzh.out.log')}</string>`,
      `  <key>StandardErrorPath</key><string>${path.join(os.tmpdir(), 'agzh.err.log')}</string>`,
      '</dict></plist>\n'
    ].join('\n');
    fs.writeFileSync(plistFile, xml, 'utf8');
    spawnSync('launchctl', ['bootout', `gui/${uid}/${LAUNCHD_ID}`], { stdio: 'ignore' });
    spawnSync('launchctl', ['bootstrap', `gui/${uid}`, plistFile], { stdio: 'ignore' });
    spawnSync('launchctl', ['kickstart', '-k', `gui/${uid}/${LAUNCHD_ID}`], { stdio: 'ignore' });
    return plistFile;
  }

  if (process.platform === 'win32') {
    // Non-admin user Startup folder + UTF-16LE VBScript (zero UAC elevation required, zero console window, CJK path safe)
    const fallbackStartup = path.win32.join(
      process.env.APPDATA || path.win32.join(homeDir, 'AppData', 'Roaming'),
      'Microsoft',
      'Windows',
      'Start Menu',
      'Programs',
      'Startup'
    );
    const startupDir = resolveWindowsSpecialFolder('Startup', fallbackStartup);
    const startupVbs = path.win32.join(startupDir, 'Antigravity-ZH.vbs');
    const legacyStartupLnk = path.win32.join(startupDir, 'Antigravity-ZH.lnk');
    const legacyConfigVbs = path.win32.join(PROJECT_DIR, 'config', 'win-background.vbs');

    if (!enable) {
      stopWatcherProcess();
      for (const f of [startupVbs, legacyStartupLnk, legacyConfigVbs]) {
        try {
          if (fs.existsSync(f)) fs.unlinkSync(f);
        } catch {}
      }
      spawnSync('schtasks.exe', ['/Delete', '/TN', 'AntigravityZHWatcher', '/F'], { windowsHide: true, stdio: 'ignore' });
      return startupVbs;
    }

    fs.mkdirSync(startupDir, { recursive: true });
    const cmd = `"${process.execPath.replace(/"/g, '""')}" --disable-warning=ExperimentalWarning "${WATCHER_ENTRY.replace(/"/g, '""')}"`;
    const vbsBuf = formatUtf16LeVbsBuffer([
      'Dim sh',
      'Set sh = CreateObject("WScript.Shell")',
      `sh.Run "${cmd}", 0, False`
    ]);
    fs.writeFileSync(startupVbs, vbsBuf);
    spawnSync('wscript.exe', ['//B', '//NoLogo', startupVbs], { windowsHide: true, stdio: 'ignore' });
    return startupVbs;
  }

  // Linux fallback
  const unitFile = path.join(homeDir, '.config', 'systemd', 'user', 'agzh.service');
  if (!enable) {
    spawnSync('systemctl', ['--user', 'disable', '--now', 'agzh.service'], { stdio: 'ignore' });
    try {
      if (fs.existsSync(unitFile)) fs.unlinkSync(unitFile);
    } catch {}
    return unitFile;
  }
  fs.mkdirSync(path.dirname(unitFile), { recursive: true });
  fs.writeFileSync(
    unitFile,
    `[Unit]\nDescription=Antigravity-ZH Watcher\n[Service]\nExecStart="${process.execPath}" "${WATCHER_ENTRY}"\nRestart=always\n[Install]\nWantedBy=default.target\n`,
    'utf8'
  );
  spawnSync('systemctl', ['--user', 'daemon-reload'], { stdio: 'ignore' });
  spawnSync('systemctl', ['--user', 'enable', '--now', 'agzh.service'], { stdio: 'ignore' });
  const bg = spawn(process.execPath, ['--disable-warning=ExperimentalWarning', WATCHER_ENTRY], {
    detached: true,
    stdio: 'ignore'
  });
  bg.unref();
  return unitFile;
}
