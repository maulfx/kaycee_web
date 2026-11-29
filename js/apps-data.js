/**
 * Kaycee Studio — Central App & Release Data Registry
 * Edit versions, download links, release notes, or guides right here.
 */
window.KAYCEE_HUB_DATA = {
  apps: [
    {
      id: "kaycee-kit",
      name: "Kaycee Kit",
      mobileTitle: "Kaycee\nKit",
      eyebrow: "KAYCEE STUDIO  ◇  FEATURED RELEASE · v4.0",
      subtitle: "All-in-One After Effects Workflow & Local GPU AI Extension",
      heroDesc:
        "All-in-One After Effects Extension with Local RTX GPU AI — fast batch Pre-Comp, Audio AI stem split, Bg Remover & Auto Caption.",
      shortDesc:
        "1-click Pre-Comp/Decomp/Invert, Comp Size & FPS presets, plus local RTX CUDA Audio AI, Bg Remover & Auto Caption.",
      detailDesc:
        "Download the official ZIP package from GitHub to unlock 1-click Pre-Comp, Decomp, Comp Presets, Anchor Point D-Pad, plus local CUDA Audio AI, Background Remover, and Whisper Auto Caption right inside After Effects.",
      version: "v4.0",
      versionBadge: "v4.0 STABLE",
      size: "GitHub .ZIP",
      verSize: "v4.0 · GitHub .ZIP",
      fileName: "Kaycee_Kit_v4.0.zip",
      category: "ae",
      platformLabel: "After Effects Ext",
      packageBadge: "AFTER EFFECTS .ZIP",
      compat: "Windows 10/11 · AE CC 2020 – 2025",
      pillColor: "lavender",
      quickLabel: "Kaycee Kit · v4.0 (.zip)",
      quickIcon: "download",
      primaryCta: "↓ Download .zip",
      heroCta: "↓ Download v4.0 (.zip)",
      detailCta: "↓ Download Kaycee Kit v4.0 (.zip)",
      secondaryCta: "GitHub ↗",
      actionType: "download",
      downloadUrl: "https://github.com/maulfx/kaycee_script/archive/refs/heads/main.zip",
      repoUrl: "https://github.com/maulfx/kaycee_script",
      buildNote:
        "Direct GitHub ZIP · Includes PlayerDebugMode helper & Settings AI Engine Manager",
      previewImage: "assets/previews/ui-kaycee-kit.png",
      previewBg: "#CFE1F2",
      previewCaption: "1400 × 960 Retina Capture · Actual AE Panel",
      stageStyle: "fit",
      chips: ["Audio AI (RoFormer)", "Bg Remover (BiRefNet)", "Auto Caption"],
      specs: [
        { label: "PACKAGE TYPE", value: "GitHub .ZIP" },
        { label: "SUPPORTED AE", value: "CC 2020 – 2025" },
        { label: "ACCELERATION", value: "RTX CUDA / CPU" },
      ],
      mobileSpecs: [
        { label: "FORMAT", value: "GitHub .ZIP" },
        { label: "HOST", value: "AE 2020+" },
        { label: "GPU", value: "RTX CUDA" },
      ],
      sectionLeftTitle: "What's Included in v4.0",
      features: [
        {
          num: "01",
          title: "Fast Batch Pre-Comp & Comp Ops",
          desc: "Optimized Pre-Comp, Decomp, Invert Selection, 1-click 16:9 / 9:16 Comp Size & FPS presets + D-Pad Anchor.",
        },
        {
          num: "02",
          title: "Audio AI Stem Separation",
          desc: "Separates vocals & instrumentals locally on NVIDIA RTX CUDA GPU via MDX-Net & BS-RoFormer.",
        },
        {
          num: "03",
          title: "AI Background Remover",
          desc: "High-precision subject alpha matting using IS-Net & BiRefNet imported cleanly into your AE timeline.",
        },
        {
          num: "04",
          title: "Auto Caption + AE Font Sync",
          desc: "Whisper transcription generating clean plain text with per-word opacity pop matching your active AE font.",
        },
      ],
      sectionRightTitle: "Installation & Requirements",
      setupPill: "5-STEP SETUP",
      setupSteps: [
        "1. Download Kaycee_Kit_v4.0.zip from GitHub",
        "2. Extract folder to Adobe\\CEP\\extensions\\",
        "3. Run 1-click PlayerDebugMode .REG helper",
        "4. Open Window → Extensions → Kaycee Kit",
        "5. Open Settings tab to download AI models",
      ],
      reqTitle: "SYSTEM REQUIREMENTS",
      reqs: [
        { key: "Host App", value: "Adobe After Effects CC 2020+" },
        { key: "OS", value: "Windows 10 / 11 (64-bit)" },
        { key: "GPU (AI)", value: "NVIDIA RTX CUDA · CPU fallback" },
      ],
      changelogTag: "LATEST",
      changelogDate: "29 Nov 2026",
      changelogSummary:
        "Added CUDA GPU acceleration for Audio AI (BS-RoFormer/MDX-Net) & Bg Remover (BiRefNet), Settings AI Engine Manager, Fast Batch Pre-Comp & plain-text per-word opacity Auto Caption.",
      changelogItems: [
        {
          type: "NEW",
          text: "Local CUDA GPU acceleration for Audio AI (BS-RoFormer & MDX-Net) and Bg Remover (BiRefNet & IS-Net)",
        },
        {
          type: "NEW",
          text: "Built-in AI Engine Manager inside Settings tab with disk size monitoring & 1-click uninstall",
        },
        {
          type: "PERF",
          text: "Fast batch Pre-Comp algorithm dramatically reduces loading time on heavy multi-layer comps",
        },
        {
          type: "FIX",
          text: "Plain-text Auto Caption with per-word opacity animation inheriting your last active AE font",
        },
      ],
    },
    {
      id: "kaycee-flow",
      name: "Kaycee Flow",
      mobileTitle: "Kaycee\nFlow",
      eyebrow: "KAYCEE STUDIO  ◇  AE EASING ENGINE · v1.5+",
      subtitle: "Multi-Model Keyframe Easing Graph & Live AE Playhead Sync",
      heroDesc:
        "Shape buttery-smooth speed ramps and motion curves in After Effects — Bézier, Elastic, Bounce, Steps & Multi-Anchor with Live Playhead Sync.",
      shortDesc:
        "Visual easing curve controller supporting Bézier, Elastic, Bounce, Steps & Multi-Anchor paths with real-time AE Playhead Sync.",
      detailDesc:
        "Shape buttery-smooth speed ramps and motion curves directly inside After Effects. Supports Bézier, Elastic, Bounce, Steps, and Custom Multi-Anchor paths with real-time Playhead Sync.",
      version: "v1.5+",
      versionBadge: "v1.5+ ACTIVE",
      size: "GitHub .ZIP",
      verSize: "v1.5+ · GitHub .ZIP",
      fileName: "Kaycee_Flow_v1.5.zip",
      category: "ae",
      platformLabel: "AE Easing Extension",
      packageBadge: "AE EASING .ZIP",
      compat: "Windows / macOS · AE CC 2020 – 2025",
      pillColor: "plum-muted",
      quickLabel: "Kaycee Flow · v1.5 (.zip)",
      quickIcon: "download",
      primaryCta: "↓ Download .zip",
      heroCta: "↓ Download v1.5 (.zip)",
      detailCta: "↓ Download Kaycee Flow v1.5 (.zip)",
      secondaryCta: "GitHub ↗",
      actionType: "download",
      downloadUrl: "https://github.com/maulfx/kaycee_flow/archive/refs/heads/main.zip",
      repoUrl: "https://github.com/maulfx/kaycee_flow",
      buildNote:
        "Direct GitHub ZIP · Supports Landscape Bento & Compact Docked AE Panel layouts",
      previewImage: "assets/previews/ui-kaycee-flow.png",
      previewBg: "#D4E4F4",
      previewCaption: "1440 × 992 Retina Capture · Latest Kaycee Flow Panel",
      stageStyle: "fit",
      chips: ["Live Playhead Sync", "5 Curve Models", "Preset Library"],
      specs: [
        { label: "PACKAGE TYPE", value: "GitHub .ZIP" },
        { label: "CURVE MODELS", value: "5 Physics Engines" },
        { label: "OUTPUT MODE", value: "Bake & Expression" },
      ],
      mobileSpecs: [
        { label: "FORMAT", value: "GitHub .ZIP" },
        { label: "HOST", value: "AE 2020+" },
        { label: "MODELS", value: "5 Curves" },
      ],
      sectionLeftTitle: "Curve Engine Highlights",
      features: [
        {
          num: "01",
          title: "5 Motion Curve Models",
          desc: "Switch seamlessly between Cubic Bézier, Elastic overshoot, Bounce physics, Steps hold-keys & Custom Multi-Anchor.",
        },
        {
          num: "02",
          title: "Live AE Playhead Sync",
          desc: "Visual golden playhead marker synced directly with your selected AE keyframe span and live timecode badge.",
        },
        {
          num: "03",
          title: "Bake or Expression Apply",
          desc: "Apply clean native keyframe baking or non-destructive expressions in one click with Auto-Apply on release.",
        },
        {
          num: "04",
          title: "User Curves Preset Library",
          desc: "Save, import, export, and organize your favorite velocity graphs with instant one-click preview playback.",
        },
      ],
      sectionRightTitle: "Installation & Requirements",
      setupPill: "4-STEP SETUP",
      setupSteps: [
        "1. Download Kaycee_Flow_v1.5.zip from GitHub",
        "2. Extract folder to Adobe\\CEP\\extensions\\",
        "3. Enable PlayerDebugMode (1-click .REG)",
        "4. Open Window → Extensions → Kaycee Flow",
      ],
      reqTitle: "SYSTEM REQUIREMENTS",
      reqs: [
        { key: "Host App", value: "Adobe After Effects CC 2020+" },
        { key: "OS", value: "Windows 10/11 & macOS" },
        { key: "Footprint", value: "Ultra-light · No Python required" },
      ],
      changelogTag: "ACTIVE",
      changelogDate: "18 Nov 2026",
      changelogSummary:
        "Introduced Live AE Playhead Sync bar with timecode tag, multi-model curve controller (Bézier, Elastic, Bounce, Steps, Multi-Anchor) and Bake/Expression export.",
      changelogItems: [
        {
          type: "NEW",
          text: "Live AE Playhead Sync bar with golden timecode badge synced to selected keyframe range",
        },
        {
          type: "NEW",
          text: "Expanded 5-model easing engine: Bézier, Elastic, Bounce, Steps & Custom Multi-Anchor Path",
        },
        {
          type: "PERF",
          text: "Smooth 60FPS interactive curve canvas with Bake & Expression toggle + User Curves presets",
        },
      ],
    },
    {
      id: "kaycee-checker",
      name: "Kaycee Checker",
      mobileTitle: "Kaycee\nChecker",
      eyebrow: "KAYCEE STUDIO  ◇  TELEGRAM ANALYZER BOT · v2.1",
      subtitle: "TikTok Video Analyzer, VQ Compression Scorer & HD Downloader Bot",
      heroDesc:
        "Inspect any TikTok upload directly inside Telegram — HD visual infographic cards, codec/FPS/bitrate stats, VQ Score & Original HD downloads.",
      shortDesc:
        "Instant Telegram bot generating HD visual infographic cards with codec/FPS/bitrate stats, Phone vs Browser tier & VQ Score.",
      detailDesc:
        "Inspect any TikTok upload directly inside Telegram. Generates a high-resolution visual infographic card detailing codec (AV1/HEVC/H.264), FPS, bitrate, Phone/Browser tier, and VQ Score.",
      version: "v2.1",
      versionBadge: "v2.1 LIVE",
      size: "Cloud Bot",
      verSize: "v2.1 · @kayceechekerbot",
      fileName: "@kayceechekerbot",
      category: "telegram",
      platformLabel: "Telegram Bot",
      packageBadge: "TELEGRAM BOT",
      compat: "iOS · Android · Desktop Telegram (No Install)",
      pillColor: "blush",
      quickLabel: "Checker · @kayceechekerbot",
      quickIcon: "external",
      primaryCta: "↗ Try @kayceechekerbot",
      heroCta: "↗ Try @kayceechekerbot",
      detailCta: "↗ Open @kayceechekerbot",
      secondaryCta: "Source Code ↗",
      actionType: "external",
      downloadUrl: "https://t.me/kayceechekerbot",
      repoUrl: "https://github.com/maulfx/kaycee_checker_bot",
      buildNote:
        "24/7 Live Bot (@kayceechekerbot) · Multi-Engine Fallback · Zero Watermark",
      previewImage: "assets/previews/ui-kaycee-checker.jpg",
      previewBg: "#17212B",
      previewCaption: "521 × 662 Real Telegram Bot UI · Inline Menu & Multi-Res DL",
      stageStyle: "checker",
      chips: ["576p–Original + MP3", "Shazam & Preview", "Check & VQ Score"],
      specs: [
        { label: "PLATFORM", value: "Telegram Cloud" },
        { label: "ENGINE", value: "Python 3.11 Async" },
        { label: "DOWNLOADS", value: "Original HD + MP3" },
      ],
      mobileSpecs: [
        { label: "INSTALL", value: "None" },
        { label: "OUTPUT", value: "HD Card" },
        { label: "ENGINE", value: "VQ Score" },
      ],
      sectionLeftTitle: "Bot Analysis Capabilities",
      features: [
        {
          num: "01",
          title: "HD Visual Infographic Card",
          desc: "Renders a crisp 1200×700 analytics card featuring video cover, engagement stats, stream specs & VQ Score.",
        },
        {
          num: "02",
          title: "VQ Compression Score",
          desc: "Detects TikTok transcode compression quality and separates Mobile vs Browser playback tier instantly.",
        },
        {
          num: "03",
          title: "Deep Stream Telemetry",
          desc: "Reads exact resolution, AV1 / HEVC / H.264 codec, frame rate (30/60FPS), bitrate & shadowban status.",
        },
        {
          num: "04",
          title: "Multi-Res & Audio Grabber",
          desc: "Download watermark-free Original HD MP4, 576p/720p/1080p tiers, or extract crisp MP3 audio in one tap.",
        },
      ],
      sectionRightTitle: "How to Use & Commands",
      setupPill: "INSTANT ACCESS",
      setupSteps: [
        "1. Open @kayceechekerbot on Telegram (t.me/kayceechekerbot)",
        "2. Tap Start inside your Telegram chat",
        "3. Paste any public TikTok video link",
        "4. Receive inline menu + HD MP4 / MP3 / Check",
      ],
      reqTitle: "BOT LINK & COMMANDS",
      reqs: [
        { key: "Bot Link", value: "t.me/kayceechekerbot (@kayceechekerbot)" },
        { key: "/start", value: "Initialize bot & show quick help" },
        { key: "Send URL", value: "Auto-analyze & show inline download menu" },
      ],
      changelogTag: "LIVE",
      changelogDate: "09 Nov 2026",
      changelogSummary:
        "Upgraded HD Visual Infographic renderer, VQ Compression Score rating, AV1/HEVC/H.264 stream inspector & multi-engine fallback downloader.",
      changelogItems: [
        {
          type: "NEW",
          text: "1200×700 HD Visual Infographic Card with VQ Compression Score gauge & Mobile/Web tiers",
        },
        {
          type: "PERF",
          text: "Multi-engine async fallback pipeline supporting AV1, HEVC & H.264 stream inspection",
        },
      ],
    },
    {
      id: "kaycee-uploud",
      name: "Kaycee Uploud",
      mobileTitle: "Kaycee\nUploud",
      eyebrow: "KAYCEE STUDIO  ◇  CHROME EXTENSION · v1.1 BETA",
      subtitle: "60FPS Lossless TikTok Upload Manager & Multi-Account Studio",
      heroDesc:
        "Chrome Manifest V3 extension bypassing 576p browser canvas compression, enabling Auto HQ 60FPS uploads, Analyst FYP & KEcho detector.",
      shortDesc:
        "Chrome Manifest V3 extension bypassing 576p canvas compression, enabling Auto HQ upload, KEcho detector & Analyst FYP.",
      detailDesc:
        "Chrome Manifest V3 extension crafted for 60FPS anime & motion editors. Bypasses 576p browser canvas compression, forces Auto High-Quality uploads, and packs Analyst FYP + KEcho music detector.",
      version: "v1.1-b",
      versionBadge: "v1.1 BETA",
      size: "GitHub .ZIP",
      verSize: "v1.1-b · GitHub .ZIP",
      fileName: "Kaycee_Uploud_v1.1.zip",
      category: "chrome",
      platformLabel: "Chrome Extension",
      packageBadge: "CHROME MV3 .ZIP",
      compat: "Chrome · Edge · Brave (Manifest V3)",
      pillColor: "plum-royal",
      quickLabel: "Kaycee Uploud · v1.1 (.zip)",
      quickIcon: "download",
      primaryCta: "↓ Download .zip",
      heroCta: "↓ Download v1.1 (.zip)",
      detailCta: "↓ Download Kaycee Uploud (.zip)",
      secondaryCta: "GitHub ↗",
      actionType: "download",
      downloadUrl: "https://github.com/maulfx/kaycee_uploud/archive/refs/heads/main.zip",
      repoUrl: "https://github.com/maulfx/kaycee_uploud",
      buildNote:
        "Build v1.1-beta · Zero external tracking · Local Base64 avatar cache",
      previewImage: "assets/previews/ui-kaycee-uploud.png",
      previewBg: "#1B1426",
      previewCaption: "640 × 960 Retina Capture · Liquid Glass Chrome Popup",
      stageStyle: "uploud",
      chips: ["60FPS Bypass", "KEcho & Analyst FYP", "100% Local Privacy"],
      specs: [
        { label: "PACKAGE TYPE", value: "Unpacked .ZIP" },
        { label: "PRIVACY", value: "100% Local Data" },
        { label: "BROWSERS", value: "Chrome/Edge/Brave" },
      ],
      mobileSpecs: [
        { label: "SIZE", value: "1.8 MB" },
        { label: "FORMAT", value: "Chrome MV3" },
        { label: "PRIVACY", value: "100% Local" },
      ],
      sectionLeftTitle: "Studio Extension Features",
      features: [
        {
          num: "01",
          title: "60FPS Force & 576p Bypass",
          desc: "Prevents browser-side canvas downscaling and automatically enables TikTok's High Quality upload toggle.",
        },
        {
          num: "02",
          title: "Analyst FYP Predictor",
          desc: "Real-time TikTok engagement velocity & FYP reach estimator right inside the Liquid Glass popup.",
        },
        {
          num: "03",
          title: "KEcho Music Detector",
          desc: "Shazam-style audio recognizer for active TikTok videos with Spotify, Apple Music & MP3 shortcuts.",
        },
        {
          num: "04",
          title: "Multi-Account & Liquid FAB",
          desc: "Switch creator profiles offline with Base64 cached avatars plus floating Liquid Glass quick tools on TikTok.",
        },
      ],
      sectionRightTitle: "Load Unpacked Setup",
      setupPill: "4-STEP SETUP",
      setupSteps: [
        "1. Download & unzip Kaycee_Uploud_v1.1.zip",
        "2. Visit chrome://extensions in your browser",
        "3. Toggle Developer Mode ON (top-right)",
        "4. Click Load Unpacked → pick folder",
      ],
      reqTitle: "BROWSER COMPATIBILITY",
      reqs: [
        { key: "Standard", value: "Chrome Manifest V3" },
        { key: "Browsers", value: "Chrome, Brave, Edge, Opera GX" },
        { key: "Privacy", value: "100% Local Storage · No login" },
      ],
      changelogTag: "BETA",
      changelogDate: "02 Nov 2026",
      changelogSummary:
        "Bypass 576p canvas re-encoding for 60FPS uploads, Auto High-Quality Switch, KEcho Music Detector, Analyst FYP & Base64 Multi-Account Cache.",
      changelogItems: [
        {
          type: "NEW",
          text: "60FPS Force 576p canvas bypass, Auto High-Quality Switch & Liquid Glass Chrome Popup UI",
        },
        {
          type: "NEW",
          text: "Integrated Analyst FYP algorithm score predictor & KEcho Shazam-style music detector",
        },
      ],
    },
  ],

  installGuides: {
    ae: {
      title: "Installing GitHub .ZIP Extensions in After Effects",
      badge: "Kaycee Kit & Flow",
      steps: [
        {
          num: "01",
          title: "Download .ZIP Archive from GitHub",
          desc: "Click Download .zip on Kaycee Kit or Kaycee Flow above to grab the latest package directly from GitHub.",
        },
        {
          num: "02",
          title: "Extract to Adobe CEP Extensions Folder",
          desc: "Unzip the folder into C:\\Program Files (x86)\\Common Files\\Adobe\\CEP\\extensions\\ (Windows) or /Library/Application Support/Adobe/CEP/extensions/ (macOS).",
        },
        {
          num: "03",
          title: "Enable PlayerDebugMode (Once)",
          desc: "Run the 1-click .REG helper on the right (Windows) or Terminal command (macOS) so After Effects loads local extensions.",
        },
        {
          num: "04",
          title: "Launch Inside After Effects",
          desc: "Restart AE → Window → Extensions → Kaycee Kit / Kaycee Flow. For AI modules in Kaycee Kit, download models once via Settings.",
        },
      ],
      helperPill: "DEBUG MODE & PATH HELPER",
      helperTitle: "Enable Unsigned Extensions",
      helperDesc:
        "Required once so Adobe After Effects displays extracted GitHub ZIP extensions in the Window menu.",
      blocks: [
        {
          label: "WINDOWS EXTENSIONS FOLDER",
          code: "C:\\Program Files (x86)\\Common Files\\Adobe\\CEP\\extensions\\",
        },
        {
          label: "WINDOWS (POWERSHELL DEBUG MODE)",
          code: 'reg add "HKCU\\Software\\Adobe\\CSXS.11" /v PlayerDebugMode /t REG_SZ /d 1 /f',
        },
      ],
      helperBtnText: "↓ Download 1-Click .REG Helper",
      helperAction: "download-reg",
    },
    chrome: {
      title: "Loading Kaycee Uploud in Chrome / Brave / Edge",
      badge: "Kaycee Uploud (.zip)",
      steps: [
        {
          num: "01",
          title: "Download & Extract ZIP Archive",
          desc: "Grab Kaycee_Uploud_v1.1.zip and extract it to a permanent folder (e.g. D:\\Extensions\\Kaycee_Uploud).",
        },
        {
          num: "02",
          title: "Open Browser Extensions Page",
          desc: "Navigate to chrome://extensions (or brave://extensions / edge://extensions) in your browser address bar.",
        },
        {
          num: "03",
          title: "Enable Developer Mode",
          desc: "Flip the Developer Mode switch in the top-right corner ON to reveal the Load Unpacked button.",
        },
        {
          num: "04",
          title: "Load Unpacked & Pin Extension",
          desc: "Click Load Unpacked → select the extracted folder containing manifest.json, then pin Kaycee :3 to your toolbar.",
        },
      ],
      helperPill: "CHROME MV3 QUICK TIP",
      helperTitle: "Keep Folder Permanent",
      helperDesc:
        "Chromium reads unpacked extensions directly from disk — keep the extracted folder in a safe directory.",
      blocks: [
        {
          label: "CHROME / BRAVE EXTENSIONS URL",
          code: "chrome://extensions",
        },
        {
          label: "EDGE EXTENSIONS URL",
          code: "edge://extensions",
        },
      ],
      helperBtnText: "↓ Download Kaycee Uploud (.zip)",
      helperAction: "download-uploud",
    },
    telegram: {
      title: "Using @kayceechekerbot in Telegram",
      badge: "Zero Install · Live Bot",
      steps: [
        {
          num: "01",
          title: "Open @kayceechekerbot on Telegram",
          desc: "Click Try @kayceechekerbot or visit https://t.me/kayceechekerbot directly from your phone or desktop.",
        },
        {
          num: "02",
          title: "Press Start in Telegram",
          desc: "Tap /start inside Telegram on iOS, Android, Windows, macOS, or Telegram Web — no software install needed.",
        },
        {
          num: "03",
          title: "Paste Any TikTok Video URL",
          desc: "Share a TikTok link directly to @kayceechekerbot to trigger stream & VQ quality analysis.",
        },
        {
          num: "04",
          title: "Pick Resolution, Check, Shazam or MP3",
          desc: "Use the inline menu buttons for 576p / 720p / 1080p / Original HD, MP3, Shazam music lookup, or Check VQ Score.",
        },
      ],
      helperPill: "LIVE BOT & SELF-HOST",
      helperTitle: "Try Live or Self-Host",
      helperDesc:
        "Use @kayceechekerbot immediately on Telegram, or clone the open-source Python 3.11 repo to run your own instance.",
      blocks: [
        {
          label: "DIRECT TELEGRAM BOT LINK",
          code: "https://t.me/kayceechekerbot",
        },
        {
          label: "SELF-HOST CLONE COMMAND",
          code: "git clone https://github.com/maulfx/kaycee_checker_bot.git && pip install -r requirements.txt",
        },
      ],
      helperBtnText: "↗ Open @kayceechekerbot",
      helperAction: "open-checker",
    },
  },

  faqs: [
    {
      q: "Panel gak muncul di Window → Extensions di After Effects?",
      a: "Pastikan PlayerDebugMode sudah di-set ke 1 untuk versi CSXS After Effects kamu (CSXS.10 / CSXS.11 / CSXS.12), lalu restart penuh After Effects. Kamu bisa klik tombol 'Download 1-Click .REG Helper' di atas agar otomatis mengisi semua versi CSXS Windows.",
    },
    {
      q: "Apakah Audio AI & Bg Remover di Kaycee Kit wajib GPU NVIDIA RTX?",
      a: "Tidak wajib — tersedia mode CPU fallback otomatis. Namun GPU NVIDIA RTX (CUDA) mempercepat proses stem separation BS-RoFormer & background matting BiRefNet hingga 6–10× lebih cepat.",
    },
    {
      q: "Bagaimana cara update ke versi terbaru tanpa menghapus preset?",
      a: "Timpa langsung folder extension dengan isi file .zip terbaru dari GitHub. Preset kurva Kaycee Flow dan model AI Kaycee Kit disimpan terpisah sehingga seluruh preset & engine kamu tetap aman.",
    },
    {
      q: "Apakah Kaycee Uploud butuh login akun atau kirim data ke server?",
      a: "Tidak. Kaycee Uploud berjalan 100% lokal di browser Chrome/Brave/Edge dengan cache avatar Base64 lokal tanpa pernah meminta atau menyimpan password akunmu.",
    },
  ],
};
