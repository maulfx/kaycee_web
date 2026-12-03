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
        "All-in-One After Effects Extension with Local RTX GPU AI — batch Pre-Comp, Trim Remap, Active Comp auto-sync, Audio AI, BiRefNet & Auto Caption.",
      shortDesc:
        "Batch Pre-Comp/Decomp/Trim Remap, Live Active Comp sync, Comp presets, plus local CUDA Audio AI, BiRefNet Bg Remover & Auto Caption.",
      detailDesc:
        "Download the official release from GitHub to unlock Pre-Comp (custom prefix), Decomp, Invert, Trim Remap, Live Active Comp auto-sync, Anchor Point D-Pad, plus local CUDA Audio AI, BiRefNet 4K+ Background Remover, and editable faster-whisper Auto Caption inside After Effects.",
      version: "v1.2",
      versionBadge: "v1.2 RELEASE",
      size: "GitHub .ZIP",
      verSize: "v1.2 · GitHub .ZIP",
      fileName: "Kaycee_Kit_v1.2.zip",
      category: "ae",
      platformLabel: "After Effects Ext",
      packageBadge: "AFTER EFFECTS .ZIP",
      compat: "Windows 10/11 · AE CC 2019 – 2026",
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
        "GitHub Release Tag 1.2 + Updates (03 Dec 2026) · Direct ZIP · Includes Settings AI Engine Manager",
      previewImage: "assets/previews/ui-kaycee-kit.png",
      previewBg: "#CFE1F2",
      previewCaption: "1400 × 960 Retina Capture · Actual AE Panel",
      stageStyle: "fit",
      chips: ["Audio AI (RoFormer)", "BiRefNet 4K+ Matte", "Editable Auto Caption"],
      specs: [
        { label: "GITHUB RELEASE", value: "v1.2 (Tag 1.2)" },
        { label: "SUPPORTED AE", value: "CC 2019 – 2026" },
        { label: "ACCELERATION", value: "RTX CUDA / CPU" },
      ],
      mobileSpecs: [
        { label: "RELEASE", value: "v1.2 .ZIP" },
        { label: "HOST", value: "AE 2019+" },
        { label: "GPU", value: "RTX CUDA" },
      ],
      sectionLeftTitle: "What's Included in Kaycee Kit",
      features: [
        {
          num: "01",
          title: "Comp Ops, Trim Remap & Live Sync",
          desc: "Pre-Comp with custom prefix modal, Decomp, Invert, Trim Remap, custom Comp FPS/Size (+) presets, Anchor D-Pad & live Active Comp auto-sync.",
        },
        {
          num: "02",
          title: "Audio AI Stem Separation",
          desc: "Separates vocals & instrumentals locally on NVIDIA RTX CUDA GPU via MDX-Net & BS-RoFormer with bundled FFmpeg and auto stem import.",
        },
        {
          num: "03",
          title: "AI Background Remover (4K+)",
          desc: "High-precision subject alpha matting using IS-Net & BiRefNet with 4K+ smart-scaling, imported cleanly into your AE timeline.",
        },
        {
          num: "04",
          title: "Editable Auto Caption + Font Sync",
          desc: "Local faster-whisper (small / large-v3-turbo) transcription with editable transcript box, Apply Edited & per-word opacity pop matching AE font.",
        },
      ],
      sectionRightTitle: "Installation & Requirements",
      setupPill: "5-STEP SETUP",
      setupSteps: [
        "1. Download Kaycee_Kit_v1.2.zip from GitHub Releases",
        "2. Extract folder to C:\\Program Files\\Common Files\\Adobe\\CEP\\extensions\\",
        "3. Run 1-click PlayerDebugMode .REG helper",
        "4. Open Window → Extensions → Kaycee",
        "5. Open Settings tab to run AI Engine Manager",
      ],
      reqTitle: "SYSTEM REQUIREMENTS",
      reqs: [
        { key: "Host App", value: "Adobe After Effects CC 2019+" },
        { key: "OS", value: "Windows 10 / 11 (64-bit)" },
        { key: "GPU (AI)", value: "NVIDIA RTX CUDA · CPU fallback" },
      ],
      changelogTag: "LATEST",
      changelogDate: "03 Dec 2026",
      changelogSummary:
        "GitHub Release 1.2 + Dec Updates: Active Comp auto-sync, Trim Remap, custom FPS/Size presets, BiRefNet 4K+ smart-scaling, editable faster-whisper captions & AI Engine Manager.",
      changelogItems: [
        {
          type: "NEW",
          text: "Added Active Comp live auto-sync (Size, FPS & Anchor Point readout on panel focus/tab switch), Trim Remap & custom FPS/Size (+) presets",
        },
        {
          type: "NEW",
          text: "Upgraded Auto Caption with faster-whisper (small / large-v3-turbo), editable transcript box & Apply Edited + BiRefNet 4K+ Bg Remover",
        },
        {
          type: "NEW",
          text: "Implemented CEP panel with frosted glass UI, 20-band Tight Mascot Wrap & Settings AI Engine Manager (setup-engine.ps1)",
        },
        {
          type: "PERF",
          text: "Integrated local RTX CUDA / CPU Audio AI (MDX-Net & BS-RoFormer) with auto-importing stems & bundled FFmpeg",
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
              text: "Added Python backend scripts & JS modules for AI media processing (Audio AI, BiRefNet 4K+ Bg Remover & editable faster-whisper Auto Caption)",
            },
            {
              type: "NEW",
              text: "Implemented frosted glass CEP panel with 20-band Tight Mascot Wrap, Active Comp live sync, Trim Remap & custom Comp FPS/Size presets",
            },
            {
              type: "NEW",
              text: "Added Settings AI Engine Manager with automated PowerShell setup script (setup-engine.ps1) for local CUDA / CPU dependencies",
            },
            {
              type: "PERF",
              text: "Integrated local AI audio separation engine (MDX-Net & BS-RoFormer) with auto-importing stems & bundled FFmpeg",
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
        "Shape buttery-smooth speed ramps and motion curves in After Effects — Bézier, Elastic, Bounce, Steps & Custom Multi-Anchor with Live Playhead Sync.",
      shortDesc:
        "Visual easing curve engine supporting Bézier, Elastic, Bounce, Steps & Custom Multi-Anchor paths with Bake/Expression & Live AE Playhead Sync.",
      detailDesc:
        "Shape buttery-smooth speed ramps and motion curves directly inside After Effects. Supports Bézier, Elastic, Bounce, Steps, and Custom Multi-Anchor paths with Bake & Expression export, preset library, 20-band Mascot Wrap, and real-time AE Playhead Sync.",
      version: "v1.0",
      versionBadge: "v1.0 RELEASE",
      size: "GitHub .ZIP",
      verSize: "v1.0 · GitHub .ZIP",
      fileName: "Kaycee_Flow_v1.0.zip",
      category: "ae",
      platformLabel: "AE Easing Extension",
      packageBadge: "AE EASING .ZIP",
      compat: "Windows / macOS · AE CC 2020 – 2026",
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
        "GitHub Release Tag 1.0 + Docs (03 Dec 2026) · Direct ZIP · Landscape Bento & Docked AE Panel",
      previewImage: "assets/previews/ui-kaycee-flow.png",
      previewBg: "#D4E4F4",
      previewCaption: "1440 × 992 Retina Capture · Latest Kaycee Flow Panel",
      stageStyle: "fit",
      chips: ["Live Playhead Sync", "5 Curve Models", "Bake & Expression"],
      specs: [
        { label: "GITHUB RELEASE", value: "v1.0 (Tag 1.0)" },
        { label: "CURVE MODELS", value: "5 Physics Engines" },
        { label: "SUPPORTED AE", value: "CC 2020 – 2026" },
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
          desc: "Switch seamlessly between Cubic Bézier, Elastic overshoot, Bounce physics, Steps hold-keys & Custom Multi-Anchor paths.",
        },
        {
          num: "02",
          title: "Live AE Playhead Sync",
          desc: "Real-time golden playhead marker synced directly with your selected AE keyframe span and live composition timecode.",
        },
        {
          num: "03",
          title: "Bake or Expression Apply",
          desc: "Apply clean native keyframe baking or non-destructive expressions in one click with optional Auto-Apply on handle release.",
        },
        {
          num: "04",
          title: "Presets & Adaptive Bento UI",
          desc: "Save, import, export User Curves with live dot preview playback, plus responsive docked or landscape Bento with 20-band Mascot Wrap.",
        },
      ],
      sectionRightTitle: "Installation & Requirements",
      setupPill: "4-STEP SETUP",
      setupSteps: [
        "1. Download Kaycee_Flow_v1.0.zip from GitHub Releases",
        "2. Extract folder to C:\\Program Files\\Common Files\\Adobe\\CEP\\extensions\\",
        "3. Enable PlayerDebugMode (1-click .REG)",
        "4. Open Window → Extensions → Flow",
      ],
      reqTitle: "SYSTEM REQUIREMENTS",
      reqs: [
        { key: "Host App", value: "Adobe After Effects CC 2020+" },
        { key: "OS", value: "Windows 10/11 & macOS" },
        { key: "Footprint", value: "Ultra-light · No Python required" },
      ],
      changelogTag: "LATEST",
      changelogDate: "03 Dec 2026",
      changelogSummary:
        "GitHub Release 1.0 + Docs Update: Kaycee Bento frosted-glass UI theme, 5 easing engines (Bézier, Elastic, Bounce, Steps, Custom), 20-band Mascot Wrap & Live AE Playhead Sync.",
      changelogItems: [
        {
          type: "NEW",
          text: "Added Kaycee Bento frosted-glass UI theme (kaycee-bento.css), 20-band Mascot Wrap & multi-model engine scripts (kaycee_engines_ui.js)",
        },
        {
          type: "NEW",
          text: "Created redesigned panel HTML structure supporting Bézier, Elastic, Bounce, Steps & Custom Multi-Anchor paths with User Curves library",
        },
        {
          type: "NEW",
          text: "Initialized Kaycee Flow CEP extension manifest (Window → Extensions → Flow), Live AE Playhead Sync & Bake/Expression engine",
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
              text: "Added Kaycee Bento frosted-glass UI theme (kaycee-bento.css), 20-band Mascot Wrap & multi-model engine scripts (kaycee_engines_ui.js)",
            },
            {
              type: "NEW",
              text: "Created redesigned panel HTML structure supporting Bézier, Elastic, Bounce, Steps & Custom Multi-Anchor paths",
            },
            {
              type: "NEW",
              text: "Initialized Kaycee Flow CEP extension manifest (Window → Extensions → Flow), Live AE Playhead Sync & Bake/Expression engine",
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
        "Inspect any TikTok upload directly inside Telegram — HD infographic cards, codec/FPS/bitrate stats, VQ Score, Shazam lookup & Original HD downloads.",
      shortDesc:
        "Telegram bot generating HD visual infographic cards with codec/FPS/bitrate, Phone vs Browser tier, VQ Score, Shazam & multi-res downloads.",
      detailDesc:
        "Inspect any TikTok upload directly inside Telegram. Generates a high-resolution visual infographic card detailing codec (AV1/HEVC/H.264), FPS, bitrate, Phone/Browser tier, region flag, shadowban status, VQ Score, plus Shazam lookup & watermark-free downloads.",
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
          title: "Deep Stream Telemetry & Region",
          desc: "Reads Phone/Browser tier, AV1/HEVC/H.264 codec, FPS, bitrate, country flag, shadowban status & expandable stream URLs.",
        },
        {
          num: "04",
          title: "Multi-Res, MP3, Shazam & Recheck",
          desc: "Grab watermark-free 576p/720p/1080p/Original HD MP4 or MP3, identify songs via Shazam, preview clips, and Recheck in-place.",
        },
      ],
      sectionRightTitle: "How to Use & Commands",
      setupPill: "INSTANT ACCESS",
      setupSteps: [
        "1. Open @kayceechekerbot on Telegram (t.me/kayceechekerbot)",
        "2. Tap /start inside your Telegram chat",
        "3. Paste any public TikTok video link",
        "4. Pick 576p–Original HD, MP3, Shazam, Preview, or Check",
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
      subtitle: "60FPS Lossless TikTok Uploader, Analyst FYP, Stats & KEcho Studio",
      heroDesc:
        "Chrome Manifest V3 extension bypassing 576p canvas compression — Auto HQ 60FPS uploads, Analyst FYP predictor, Live Stats, KEcho & HD Downloader.",
      shortDesc:
        "Chrome MV3 extension bypassing 576p canvas compression with Auto HQ 60FPS upload, Analyst FYP, Live Stats, KEcho & HD/MP3 Downloader.",
      detailDesc:
        "Chrome Manifest V3 extension (loaded as Kaycee Studio) crafted for 60FPS anime & motion editors. Bypasses 576p browser canvas compression, forces Auto High-Quality uploads, and packs Analyst FYP, Video Stats + Best Upload Time, KEcho music detector, and watermark-free HD/MP3 downloads.",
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
        "GitHub main (0c792fe) · v1.1.0-beta · Local Base64 Avatar Cache + AnalystFYP Engine",
      previewImage: "assets/previews/ui-kaycee-uploud.png",
      previewBg: "#1B1426",
      previewCaption: "640 × 960 Retina Capture · Liquid Glass Chrome Popup",
      stageStyle: "uploud",
      chips: ["60FPS Bypass", "Analyst FYP & Stats", "KEcho & Liquid Glass"],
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
          title: "Analyst FYP & Best Upload Stats",
          desc: "Real-time FYP probability score & batch distribution lifecycle (powered by AnalystFYP), plus live account Stats & Best Upload Time.",
        },
        {
          num: "03",
          title: "KEcho Detector & HD Downloader",
          desc: "Scan active TikTok audio for Shazam/Spotify/Apple Music matches and download watermark-free HD MP4 or MP3 straight from any tab.",
        },
        {
          num: "04",
          title: "Offline Avatar Cache & Liquid Glass",
          desc: "Isolated Base64 multi-account sync across TikTok Studio, single-window morphing FAB, Dark/Light custom colors & EN/ID bilingual UI.",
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
          desc: "Unzip the folder into C:\\Program Files\\Common Files\\Adobe\\CEP\\extensions\\ (Windows) or /Library/Application Support/Adobe/CEP/extensions/ (macOS).",
        },
        {
          num: "03",
          title: "Enable PlayerDebugMode (Once)",
          desc: "Run the 1-click .REG helper on the right (Windows) or Terminal command (macOS) so After Effects loads local extensions.",
        },
        {
          num: "04",
          title: "Launch Inside After Effects",
          desc: "Restart AE → Window → Extensions → Kaycee (for Kit) or Flow (for Kaycee Flow). For AI modules in Kaycee Kit, run Settings AI Engine Manager once.",
        },
      ],
      helperPill: "DEBUG MODE & PATH HELPER",
      helperTitle: "Enable Unsigned Extensions",
      helperDesc:
        "Required once so Adobe After Effects displays extracted GitHub ZIP extensions in the Window menu.",
      blocks: [
        {
          label: "WINDOWS EXTENSIONS FOLDER",
          code: "C:\\Program Files\\Common Files\\Adobe\\CEP\\extensions\\",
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
          desc: "Click Load Unpacked → select the extracted folder containing manifest.json, then pin Kaycee Studio to your toolbar and open tiktok.com.",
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
      a: "Tidak butuh login atau password akun TikTok. Pengaturan, 60FPS bypass & cache avatar Base64 disimpan 100% lokal di browser Chrome/Brave/Edge (sedangkan Analyst FYP & KEcho hanya memeriksa URL/audio video saat kamu menekan Scan).",
    },
  ],
};
