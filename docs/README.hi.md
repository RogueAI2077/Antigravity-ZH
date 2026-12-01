<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Google Antigravity 2.x के लिए हिन्दी और 21 भाषाओं का नॉन-इनवेसिव UI लोकलाइज़ेशन पैक**

<p>
  <img src="https://img.shields.io/badge/Validated-21%2F21%20Locales%20(55%2C713%20Entries)-10b981?style=flat-square" alt="21/21 Locales Validated" />
  <a href="https://github.com/RogueAI2077/Antigravity-i18n/releases/latest"><img src="https://img.shields.io/badge/Version-v2.0.1-2563eb?style=flat-square" alt="Version" /></a>
  <img src="https://img.shields.io/badge/Antigravity-v2.36.0%20%26%20v2.x-0ea5e9?style=flat-square" alt="Supported Version" />
  <img src="https://img.shields.io/badge/Locales-21%20Languages%20%2B%20RTL-10b981?style=flat-square" alt="Languages" />
</p>

<p>
  <a href="../README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.pt-BR.md">Português (BR)</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <a href="./README.ru.md">Русский</a> ·
  <a href="./README.it.md">Italiano</a> ·
  <a href="./README.pl.md">Polski</a> ·
  <a href="./README.nl.md">Nederlands</a> ·
  <a href="./README.uk.md">Українська</a> ·
  <a href="./README.tr.md">Türkçe</a> ·
  <a href="./README.ar.md">العربية</a> ·
  <a href="./README.fa.md">فارسی</a> ·
  <b>हिन्दी</b> ·
  <a href="./README.id.md">Bahasa Indonesia</a> ·
  <a href="./README.vi.md">Tiếng Việt</a> ·
  <a href="./README.th.md">ไทย</a> ·
  <a href="./README.ms.md">Bahasa Melayu</a>
</p>

</div>

---

> [!NOTE]
> **अनौपचारिक कम्युनिटी प्रोजेक्ट**: `Antigravity-i18n` एक स्वतंत्र, ओपन-सोर्स UI लोकलाइज़ेशन यूटिलिटी है और इसका Google LLC से कोई आधिकारिक संबंध या समर्थन नहीं है।  
> **व्यक्तिगत और गैर-व्यावसायिक उपयोग के लिए निःशुल्क**: व्यक्तिगत व शैक्षणिक उपयोग मुफ़्त है; व्यावसायिक पुनर्विक्रय वर्जित है (देखें [LICENSE](../LICENSE))।

## मुख्य विशेषताएँ

- **100% नॉन-इनवेसिव**: `app.asar` या किसी भी साइन्ड बाइनरी को नहीं छूता — macOS कोड साइनिंग, अनुमतियाँ और `v2.36.0` / `v2.x` के आधिकारिक ऑटो-अपडेट पूरी तरह सुरक्षित रहते हैं।
- **21 वैश्विक भाषाएँ + तुरंत अंग्रेज़ी रिस्टोर**: प्रति भाषा 2,653 सत्यापित UI एंट्रीज़ और 80+ डायनामिक regex टेम्प्लेट (कुल 55,713 एंट्रीज़) के साथ बिना किसी नुकसान के मूल अंग्रेज़ी में वापसी।
- **बेहद हल्का और तेज़**: स्टार्टअप पर केवल ~268 KB लोड होता है, और बाकी भाषाएँ `Runtime.addBinding` के ज़रिए `~5ms` में ऑन-डिमांड CDP स्ट्रीमिंग से आती हैं।
- **नेटिव RTL सपोर्ट**: अरबी (`ar`) और फ़ारसी (`fa`) के लिए पूर्ण RTL लेआउट, कोड एडिटर, टर्मिनल और फ़ाइल पथों के सख्त `LTR` आइसोलेशन के साथ।
- **डेवलपर टर्मिनोलॉजी मोड**: `Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact` और `Hook` जैसे तकनीकी शब्दों को अंग्रेज़ी में ही बनाए रखने का विकल्प।
- **स्मार्ट भाषा स्विचर**: सर्चेबल 22-भाषाओं वाला Shadow DOM फ़्लोटिंग कैप्सूल और नेटिव Appearance Settings ड्रॉपडाउन।
- **शून्य थर्ड-पार्टी डिपेंडेंसीज़**: केवल Node.js `>= 22.0.0` स्टैंडर्ड लाइब्रेरी पर आधारित, `127.0.0.1` पर 100% ऑफ़लाइन संचालन।

## लाइव प्रीव्यू

| जापानी (`ja`) · सर्चेबल 22-भाषाओं का कैप्सूल | अरबी (`ar`) · नेटिव RTL + सख्त LTR कोड आइसोलेशन |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="440" alt="Searchable 22-Language Capsule Preview" /> | <img src="./assets/preview-ar-rtl.png" width="440" alt="Arabic RTL with LTR Code Isolation Preview" /> |

## त्वरित शुरुआत (Quick Start)

**आवश्यकताएँ**: Google Antigravity `v2.36.0` / `v2.x` · macOS 13.0+ या Windows 10/11 · Node.js `>= 22.0.0` (न होने पर इंस्टॉलर अपने आप पोर्टेबल Node 22 सेटअप कर लेता है)।

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

**macOS**:
```bash
./install.sh                  # सिस्टम भाषा अपने आप पहचानें
./install.sh hi               # हिन्दी सक्रिय करें
./install.sh hi --dev-terms   # तकनीकी शब्द (Agent/MCP/Hook) अंग्रेज़ी में रखें
./uninstall.sh                # साफ़ अनइंस्टॉल और मूल अंग्रेज़ी रिस्टोर
```

**Windows (PowerShell / CMD)**:
```bat
.\install.cmd -Lang hi        :: हिन्दी सक्रिय करें (बिना Admin अधिकार के)
.\uninstall.cmd               :: अनइंस्टॉल करें और मूल अंग्रेज़ी वापस लाएँ
```

## शॉर्टकट, CLI और कस्टम ओवरराइड

- **कीबोर्ड शॉर्टकट**: `⌥⇧L` / `Alt+Shift+L` से सक्रिय भाषा ⇄ मूल अंग्रेज़ी टॉगल करें; `⌥⇧B` / `Alt+Shift+B` से नीचे-दाएँ कैप्सूल दिखाएँ या छिपाएँ।
- **कस्टम अनुवाद (Hot-Reload)**: किसी भी अनुवाद को अपनी पसंद के अनुसार बदलने के लिए [locales/custom.user.json](../locales/custom.user.json) संपादित करें — बदलाव खुले विंडो में तुरंत लागू होते हैं।

```bash
node ./bin/agzh.mjs list      # सभी 21 उपलब्ध भाषाएँ देखें
node ./bin/agzh.mjs use hi    # लाइव हिन्दी भाषा पर स्विच करें
node ./bin/agzh.mjs terms on  # डेवलपर टर्मिनोलॉजी मोड चालू करें
node ./bin/agzh.mjs status    # सक्रिय भाषा, डेमॉन और CDP पोर्ट की स्थिति जाँचें
```

## योगदान, सुरक्षा और समुदाय

किसी छूटी हुई स्ट्रिंग की रिपोर्ट करने, अनुवाद सुधारने या सुरक्षा नीति देखने के लिए [CONTRIBUTING.md](../CONTRIBUTING.md) और [SECURITY.md](../SECURITY.md) पढ़ें।

यदि **Antigravity-i18n** ने आपके रोज़मर्रा के डेवलपमेंट वर्कफ़्लो को आसान बनाया है, तो कृपया रिपॉज़िटरी को एक **Star ⭐** ज़रूर दें ताकि अन्य भारतीय और वैश्विक डेवलपर्स भी इसे खोज सकें!
