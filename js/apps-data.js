/**
 * Kaycee Studio — Central App & Release Data Registry
 * Versions, release tags, download ZIPs, and changelogs synced directly from github.com/maulfx.
 */
window.KAYCEE_HUB_DATA = {
  apps: [
    {
      id: "kaycee-kit",
      githubRepo: "maulfx/kaycee_script",
      name: "Kaycee Kit",
      mobileTitle: "Kaycee\nKit",
      eyebrow: "KAYCEE STUDIO  ◇  FEATURED RELEASE · v1.2",
      subtitle: "All-in-One After Effects Workflow & Local GPU AI Extension",
      heroDesc:
        "All-in-One After Effects Extension with Local RTX GPU AI — fast batch Pre-Comp, Audio AI stem split, Bg Remover & Auto Caption.",
      shortDesc:
        "1-click Pre-Comp/Decomp/Invert, Comp Size & FPS presets, plus local RTX CUDA Audio AI, Bg Remover & Auto Caption.",
      detailDesc:
        "Download the official ZIP release from GitHub to unlock 1-click Pre-Comp, Decomp, Comp Presets, Anchor Point D-Pad, plus local CUDA Audio AI, Background Remover, and Whisper Auto Caption right inside After Effects.",
      version: "v1.2",
      versionBadge: "v1.2 RELEASE",
      size: "GitHub .ZIP",
      verSize: "v1.2 · GitHub .ZIP",
      fileName: "Kaycee_Kit_v1.2.zip",
      category: "ae",
      platformLabel: "After Effects Ext",
      packageBadge: "AFTER EFFECTS .ZIP",
      compat: "Windows 10/11 · AE CC 2020 – 2025",
      pillColor: "lavender",
      quickLabel: "Kaycee Kit · v1.2 (.zip)",
      quickIcon: "download",
      primaryCta: "↓ Download .zip",
      heroCta: "↓ Download v1.2 (.zip)",
      detailCta: "↓ Download Kaycee Kit v1.2 (.zip)",
      secondaryCta: "GitHub ↗",
      actionType: "download",
      downloadUrl: "https://github.com/maulfx/kaycee_script/archive/refs/tags/1.2.zip",
      repoUrl: "https://github.com/maulfx/kaycee_script",
      releasesUrl: "https://github.com/maulfx/kaycee_script/releases",
      buildNote:
        "GitHub Release Tag 1.2 (29 Nov 2026) · Direct ZIP · Includes Settings AI Engine Manager",
      previewImage: "assets/previews/ui-kaycee-kit.png",
      previewBg: "#CFE1F2",
      previewCaption: "1400 × 960 Retina Capture · Actual AE Panel",
      stageStyle: "fit",
      chips: ["Audio AI (RoFormer)", "Bg Remover (BiRefNet)", "Auto Caption"],
      specs: [
        { label: "GITHUB RELEASE", value: "v1.2 (Tag 1.2)" },
        { label: "SUPPORTED AE", value: "CC 2020 – 2025" },
        { label: "ACCELERATION", value: "RTX CUDA / CPU" },
      ],
      mobileSpecs: [
        { label: "RELEASE", value: "v1.2 .ZIP" },
        { label: "HOST", value: "AE 2020+" },
        { label: "GPU", value: "RTX CUDA" },
      ],
      sectionLeftTitle: "What's Included in v1.2",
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
        "1. Download Kaycee_Kit_v1.2.zip from GitHub Releases",
        "2. Extract folder to Adobe\\CEP\\extensions\\",
        "3. Run 1-click PlayerDebugMode .REG helper",
        "4. Open Window → Extensions → Kaycee",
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
        "GitHub Release 1.2: Python AI media processing backend, frosted glass CEP panel with dynamic layout, Bg Remover, Auto Caption & CUDA GPU support.",
      changelogItems: [
        {
          type: "NEW",
          text: "Added Python backend scripts & JS modules for AI-powered media processing (Audio AI, Bg Remover & Auto Caption)",
        },
        {
          type: "NEW",
          text: "Implemented CEP panel with frosted glass UI & dynamic mascot-aware layout",
        },
        {
          type: "NEW",
          text: "Added AI Image Background Remover with Python engine & automated PowerShell setup script for AI dependencies",
        },
        {
          type: "PERF",
          text: "Integrated local AI audio separation engine with auto-importing stems & bundled FFmpeg",
        },
      ],
      releases: [
        {
          tag: "1.2",
          version: "v1.2",
          badge: "LATEST",
          date: "29 Nov 2026",
          sortDate: "2026-11-29T13:46:28Z",
          releaseUrl: "https://github.com/maulfx/kaycee_script/releases/tag/1.2",
          zipUrl: "https://github.com/maulfx/kaycee_script/archive/refs/tags/1.2.zip",
          zipName: "kaycee_script-1.2.zip",
          items: [
            {
              type: "NEW",
              text: "Added Python backend scripts & JS modules for AI-powered media processing (Audio AI, Bg Remover & Auto Caption)",
            },
            {
              type: "NEW",
              text: "Implemented CEP panel with frosted glass UI & dynamic layout around mascot",
            },
            {
              type: "NEW",
              text: "Added AI Image Background Remover with Python engine & automated PowerShell setup script for AI dependencies",
            },
            {
              type: "PERF",
              text: "Integrated local AI audio separation engine with auto-importing stems & bundled FFmpeg",
            },
          ],
        },
        {
          tag: "1.1",
          version: "v1.1",
          badge: "RELEASE",
          date: "14 Oct 2026",
          sortDate: "2026-10-14T06:26:17Z",
          releaseUrl: "https://github.com/maulfx/kaycee_script/releases/tag/1.1",
          zipUrl: "https://github.com/maulfx/kaycee_script/archive/refs/tags/1.1.zip",
          zipName: "kaycee_script-1.1.zip",
          items: [
            {
              type: "NEW",
              text: "Added audio source separation with MDX-Net & BS-RoFormer models",
            },
            {
              type: "NEW",
              text: "Added 1-click auto setup engine for local Python & AI dependencies",
            },
          ],
        },
        {
          tag: "1.0",
          version: "v1.0",
          badge: "INITIAL",
          date: "01 Oct 2026",
          sortDate: "2026-10-01T06:24:56Z",
          releaseUrl: "https://github.com/maulfx/kaycee_script/releases/tag/1.0",
          zipUrl: "https://github.com/maulfx/kaycee_script/archive/refs/tags/1.0.zip",
          zipName: "kaycee_script-1.0.zip",
          items: [
            {
              type: "NEW",
              text: "Initialized Kaycee CEP extension with ExtendScript backend & core UI assets",
            },
          ],
        },
      ],
    },
    {
      id: "kaycee-flow",
      githubRepo: "maulfx/kaycee_flow",
      name: "Kaycee Flow",
      mobileTitle: "Kaycee\nFlow",
      eyebrow: "KAYCEE STUDIO  ◇  AE EASING ENGINE · v1.0",
      subtitle: "Multi-Model Keyframe Easing Graph & Live AE Playhead Sync",
      heroDesc:
        "Shape buttery-smooth speed ramps and motion curves in After Effects — Bézier, Elastic, Bounce, Steps & Multi-Anchor with Live Playhead Sync.",
      shortDesc:
        "Visual easing curve controller supporting Bézier, Elastic, Bounce, Steps & Multi-Anchor paths with real-time AE Playhead Sync.",
      detailDesc:
        "Shape buttery-smooth speed ramps and motion curves directly inside After Effects. Supports Bézier, Elastic, Bounce, Steps, and Custom Multi-Anchor paths with real-time Playhead Sync.",
      version: "v1.0",
      versionBadge: "v1.0 RELEASE",
      size: "GitHub .ZIP",
      verSize: "v1.0 · GitHub .ZIP",
      fileName: "Kaycee_Flow_v1.0.zip",
      category: "ae",
      platformLabel: "AE Easing Extension",
      packageBadge: "AE EASING .ZIP",
      compat: "Windows / macOS · AE CC 2020 – 2025",
      pillColor: "plum-muted",
      quickLabel: "Kaycee Flow · v1.0 (.zip)",
      quickIcon: "download",
      primaryCta: "↓ Download .zip",
      heroCta: "↓ Download v1.0 (.zip)",
      detailCta: "↓ Download Kaycee Flow v1.0 (.zip)",
      secondaryCta: "GitHub ↗",
      actionType: "download",
      downloadUrl: "https://github.com/maulfx/kaycee_flow/archive/refs/tags/1.0.zip",
      repoUrl: "https://github.com/maulfx/kaycee_flow",
      releasesUrl: "https://github.com/maulfx/kaycee_flow/releases",
      buildNote:
        "GitHub Release Tag 1.0 (29 Nov 2026) · Direct ZIP · Landscape Bento & Docked AE Panel",
      previewImage: "assets/previews/ui-kaycee-flow.png",
      previewBg: "#D4E4F4",
      previewCaption: "1440 × 992 Retina Capture · Latest Kaycee Flow Panel",
      stageStyle: "fit",
      chips: ["Live Playhead Sync", "5 Curve Models", "Preset Library"],
      specs: [
        { label: "GITHUB RELEASE", value: "v1.0 (Tag 1.0)" },
        { label: "CURVE MODELS", value: "5 Physics Engines" },
        { label: "OUTPUT MODE", value: "Bake & Expression" },
      ],
      mobileSpecs: [
        { label: "RELEASE", value: "v1.0 .ZIP" },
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
        "1. Download Kaycee_Flow_v1.0.zip from GitHub Releases",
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
      changelogTag: "LATEST",
      changelogDate: "29 Nov 2026",
      changelogSummary:
        "GitHub Release 1.0: Kaycee Bento frosted-glass UI theme, multi-model easing engines (Bézier, Elastic, Bounce, Steps, Custom) & Live AE Playhead Sync.",
      changelogItems: [
        {
          type: "NEW",
          text: "Added Kaycee Bento frosted-glass UI theme (kaycee-bento.css) & multi-model engine scripts (kaycee_engines_ui.js)",
        },
        {
          type: "NEW",
          text: "Created redesigned panel HTML structure supporting Bézier, Elastic, Bounce, Steps & Custom Multi-Anchor paths",
        },
        {
          type: "NEW",
          text: "Initialized Kaycee Flow CEP extension manifest, Live AE Playhead Sync & Bake/Expression engine",
        },
      ],
      releases: [
        {
          tag: "1.0",
          version: "v1.0",
          badge: "LATEST",
          date: "29 Nov 2026",
          sortDate: "2026-11-29T13:45:37Z",
          releaseUrl: "https://github.com/maulfx/kaycee_flow/releases/tag/1.0",
          zipUrl: "https://github.com/maulfx/kaycee_flow/archive/refs/tags/1.0.zip",
          zipName: "kaycee_flow-1.0.zip",
          items: [
            {
              type: "NEW",
              text: "Added Kaycee Bento frosted-glass UI theme (kaycee-bento.css) & multi-model engine scripts (kaycee_engines_ui.js)",
            },
            {
              type: "NEW",
              text: "Created redesigned panel HTML structure supporting Bézier, Elastic, Bounce, Steps & Custom Multi-Anchor paths",
            },
            {
              type: "NEW",
              text: "Initialized Kaycee Flow CEP extension manifest, Live AE Playhead Sync & Bake/Expression engine",
            },
          ],
        },
      ],
    },
    {
      id: "kaycee-checker",
      githubRepo: "maulfx/kaycee_checker_bot",
      name: "Kaycee Checker",
      mobileTitle: "Kaycee\nChecker",
      eyebrow: "KAYCEE STUDIO  ◇  TELEGRAM ANALYZER BOT · main",
      subtitle: "TikTok Video Analyzer, VQ Compression Scorer & HD Downloader Bot",
      heroDesc:
        "Inspect any TikTok upload directly inside Telegram — HD visual infographic cards, codec/FPS/bitrate stats, VQ Score & Original HD downloads.",
      shortDesc:
        "Instant Telegram bot generating HD visual infographic cards with codec/FPS/bitrate stats, Phone vs Browser tier & VQ Score.",
      detailDesc:
        "Inspect any TikTok upload directly inside Telegram. Generates a high-resolution visual infographic card detailing codec (AV1/HEVC/H.264), FPS, bitrate, Phone/Browser tier, and VQ Score.",
      version: "main",
      versionBadge: "LIVE · main",
      size: "Cloud Bot",
      verSize: "main · @kayceechekerbot",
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
      releasesUrl: "https://github.com/maulfx/kaycee_checker_bot/commits/main",
      buildNote:
        "Live Bot (@kayceechekerbot) · GitHub main (df626dd · 15 Oct 2026) · Direct TikTok CDN",
      previewImage: "assets/previews/ui-kaycee-checker.jpg",
      previewBg: "#17212B",
      previewCaption: "521 × 662 Real Telegram Bot UI · Inline Menu & Multi-Res DL",
      stageStyle: "checker",
      chips: ["576p–Original + MP3", "Shazam & Preview", "Check & VQ Score"],
      specs: [
        { label: "GITHUB BRANCH", value: "main (df626dd)" },
        { label: "ENGINE", value: "Python 3.11 Async" },
        { label: "DOWNLOADS", value: "Original HD + MP3" },
      ],
      mobileSpecs: [
        { label: "BRANCH", value: "main · Live" },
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
      changelogTag: "LIVE BOT",
      changelogDate: "15 Oct 2026",
      changelogSummary:
        "GitHub main (df626dd): Improved TikTok stream resolution filtering, FPS detection & tier calculation, descriptive filenames, and direct origin CDN downloads.",
      changelogItems: [
        {
          type: "FIX",
          text: "Improved stream resolution filtering and classification logic for TikTok videos (df626dd)",
        },
        {
          type: "PERF",
          text: "Refactored video quality tier, FPS detection/propagation, stream deduplication & bitrate parsing (ed81717 · 24f51e6)",
        },
        {
          type: "NEW",
          text: "Generated descriptive video filenames from video title & hashtags + prioritized direct TikTok CDN master stream with send_document fallback (e486f59 · afa9b2c)",
        },
      ],
      releases: [
        {
          tag: "main",
          version: "main (df626dd)",
          badge: "LIVE BOT",
          date: "15 Oct 2026",
          sortDate: "2026-10-15T12:00:00Z",
          releaseUrl: "https://github.com/maulfx/kaycee_checker_bot/commits/main",
          zipUrl: "https://t.me/kayceechekerbot",
          zipName: "@kayceechekerbot",
          isExternal: true,
          items: [
            {
              type: "FIX",
              text: "Improved stream resolution filtering and classification logic for TikTok videos (df626dd)",
            },
            {
              type: "PERF",
              text: "Refactored video quality tier, FPS detection/propagation, stream deduplication & bitrate parsing (ed81717 · 24f51e6 · 8a212bd)",
            },
            {
              type: "NEW",
              text: "Generated descriptive video filenames based on title & hashtags (e486f59)",
            },
            {
              type: "NEW",
              text: "Prioritized direct TikTok origin CDN uncompressed master stream extraction with send_document fallback (afa9b2c · 72c4350)",
            },
          ],
        },
      ],
    },
    {
      id: "kaycee-uploud",
      githubRepo: "maulfx/kaycee_uploud",
      name: "Kaycee Uploud",
      mobileTitle: "Kaycee\nUploud",
      eyebrow: "KAYCEE STUDIO  ◇  CHROME EXTENSION · v1.1.0-beta",
      subtitle: "60FPS Lossless TikTok Upload Manager & Multi-Account Studio",
      heroDesc:
        "Chrome Manifest V3 extension bypassing 576p browser canvas compression, enabling Auto HQ 60FPS uploads, Analyst FYP & KEcho detector.",
      shortDesc:
        "Chrome Manifest V3 extension bypassing 576p canvas compression, enabling Auto HQ upload, KEcho detector & Analyst FYP.",
      detailDesc:
        "Chrome Manifest V3 extension crafted for 60FPS anime & motion editors. Bypasses 576p browser canvas compression, forces Auto High-Quality uploads, and packs Analyst FYP + KEcho music detector.",
      version: "v1.1.0-beta",
      versionBadge: "v1.1.0-BETA",
      size: "GitHub .ZIP",
      verSize: "v1.1.0-beta · GitHub .ZIP",
      fileName: "Kaycee_Uploud_v1.1.0-beta.zip",
      category: "chrome",
      platformLabel: "Chrome Extension",
      packageBadge: "CHROME MV3 .ZIP",
      compat: "Chrome · Edge · Brave (Manifest V3)",
      pillColor: "plum-royal",
      quickLabel: "Kaycee Uploud · v1.1.0-beta (.zip)",
      quickIcon: "download",
      primaryCta: "↓ Download .zip",
      heroCta: "↓ Download v1.1.0-beta (.zip)",
      detailCta: "↓ Download Kaycee Uploud (.zip)",
      secondaryCta: "GitHub ↗",
      actionType: "download",
      downloadUrl: "https://github.com/maulfx/kaycee_uploud/archive/refs/heads/main.zip",
      repoUrl: "https://github.com/maulfx/kaycee_uploud",
      releasesUrl: "https://github.com/maulfx/kaycee_uploud/releases",
      buildNote:
        "GitHub Release v1.1.0-beta + latest main (03 Oct 2026) · 100% Local Base64 avatar cache",
      previewImage: "assets/previews/ui-kaycee-uploud.png",
      previewBg: "#1B1426",
      previewCaption: "640 × 960 Retina Capture · Liquid Glass Chrome Popup",
      stageStyle: "uploud",
      chips: ["60FPS Bypass", "KEcho & Analyst FYP", "100% Local Privacy"],
      specs: [
        { label: "GITHUB RELEASE", value: "v1.1.0-beta" },
        { label: "PRIVACY", value: "100% Local Data" },
        { label: "BROWSERS", value: "Chrome/Edge/Brave" },
      ],
      mobileSpecs: [
        { label: "RELEASE", value: "v1.1.0-beta" },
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
        "1. Download & unzip Kaycee_Uploud_v1.1.0-beta.zip",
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
      changelogDate: "03 Oct 2026",
      changelogSummary:
        "GitHub Release v1.1.0-beta + main updates: Dynamic Base64 avatar cache, multi-account support, Kaycee_AnalystFYP real-time engine & optimized FAB styling.",
      changelogItems: [
        {
          type: "NEW",
          text: "Dynamic Avatar Cache (local Base64) & isolated multi-account support persisting across TikTok Studio / Creator Center",
        },
        {
          type: "NEW",
          text: "Integrated Kaycee_AnalystFYP real-time engine with bilingual support & restored all popup handlers (9dda43c · 68d53b8)",
        },
        {
          type: "PERF",
          text: "Optimized avatar scanning performance, CSS transform FAB dragging & updated UI theme styling (0c792fe)",
        },
      ],
      releases: [
        {
          tag: "v1.1.0-beta",
          version: "v1.1.0-beta",
          badge: "BETA",
          date: "03 Oct 2026",
          sortDate: "2026-10-03T07:47:39Z",
          releaseUrl: "https://github.com/maulfx/kaycee_uploud/releases/tag/v1.1.0-beta",
          zipUrl: "https://github.com/maulfx/kaycee_uploud/archive/refs/tags/v1.1.0-beta.zip",
          zipName: "kaycee_uploud-v1.1.0-beta.zip",
          items: [
            {
              type: "NEW",
              text: "Dynamic Avatar Cache (local Base64) & isolated multi-account support persisting across TikTok Studio / Creator Center",
            },
            {
              type: "NEW",
              text: "Integrated Kaycee_AnalystFYP real-time engine with bilingual support & restored popup handlers (9dda43c · 68d53b8)",
            },
            {
              type: "PERF",
              text: "Optimized avatar scanning performance, smooth CSS-transform FAB dragging & updated UI theme styling (0c792fe)",
            },
            {
              type: "FIX",
              text: "Improved active video playback detection on For You & TikTok feed pages",
            },
          ],
        },
        {
          tag: "v1.0.0",
          version: "v1.0.0",
          badge: "LEGACY",
          date: "29 Sep 2026",
          sortDate: "2026-09-29T07:47:16Z",
          releaseUrl: "https://github.com/maulfx/kaycee_uploud/releases/tag/v1.0.0",
          zipUrl: "https://github.com/maulfx/kaycee_uploud/archive/refs/tags/v1.0.0.zip",
          zipName: "kaycee_uploud-v1.0.0.zip",
          items: [
            {
              type: "NEW",
              text: "Initial release with 60FPS TikTok upload bypass, Liquid Glass UI & HD downloader (95c9241)",
            },
          ],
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
          title: "Download .ZIP Release from GitHub",
          desc: "Click Download .zip on Kaycee Kit (v1.2) or Kaycee Flow (v1.0) above to grab the official package directly from GitHub Releases.",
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
          desc: "Restart AE → Window → Extensions → Kaycee / Kaycee Flow. For AI modules in Kaycee Kit, download models once via Settings.",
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
          desc: "Grab Kaycee_Uploud_v1.1.0-beta.zip from GitHub and extract it to a permanent folder (e.g. D:\\Extensions\\Kaycee_Uploud).",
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
          desc: "Click Load Unpacked → select the extracted folder containing manifest.json, then pin Kaycee Studio to your toolbar.",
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
      a: "Timpa langsung folder extension dengan isi file .zip terbaru dari GitHub Releases. Preset kurva Kaycee Flow dan model AI Kaycee Kit disimpan terpisah sehingga seluruh preset & engine kamu tetap aman.",
    },
    {
      q: "Apakah Kaycee Uploud butuh login akun atau kirim data ke server?",
      a: "Tidak. Kaycee Uploud berjalan 100% lokal di browser Chrome/Brave/Edge dengan cache avatar Base64 lokal tanpa pernah meminta atau menyimpan password akunmu.",
    },
  ],
};
