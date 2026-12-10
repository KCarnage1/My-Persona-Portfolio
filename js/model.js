const Model = {
  githubUser: "KCarnage1",
  contactEmail: "rajesholbis@gmail.com",

  state: { project: 0, skillGroup: 0, skill: 0, screen: "home", menuIndex: 0, reposLoaded: false, skillsBuilt: false, aboutBuilt: false, projectsBuilt: false, filter: "all", modal: -1, motion: true, theme: "p5" },
  screens: ["home", "projects", "skills", "about", "contact"],
  sections: ["projects", "skills", "about", "contact"],
  captions: {
    projects: "Things I've built and shipped",
    skills: "What I work with",
    about: "Who I am",
    contact: "Get in touch",
  },

  categories: [
    { id: "all", label: "All" },
    { id: "web", label: "Web" },
    { id: "game", label: "Games" },
    { id: "mod", label: "Mods" },
    { id: "tool", label: "Tools" },
  ],

  projects: [
    {
      id: "jiran-connect", repo: "jiran-connect", cat: "web", year: "2026", color: "#18c29c", cover: "JIRAN",
      shots: [
        { src: "assets/projects/jiran-connect-1.jpg", alt: "Jiran Connect landing page in English" },
        { src: "assets/projects/jiran-connect-2.jpg", alt: "The same landing page in Arabic, laid out right to left" },
        { src: "assets/projects/jiran-connect-3.jpg", alt: "Sign-in screen in Arabic with the demo account filled in" }],
      title: "JIRAN CONNECT", tag: "Next.js · TypeScript",
      desc: "Privacy-first UAE community platform that connects locals and newcomers through verified majlis, real gatherings and cultural exchange. Arabic-first, fully bilingual, with a custom Glass UI.",
      highlights: [
        "Next.js 16 App Router with React 19 and strict TypeScript, styled with Tailwind CSS v4 design tokens.",
        "Arabic and English with full right-to-left support: layouts use CSS logical properties, so every screen mirrors without a second stylesheet.",
        "Supabase schema with row-level security on every table, an append-only moderation log and race-safe RSVPs that auto-waitlist at capacity.",
        "Hash-only identity verification flow: ID numbers are stored only as salted SHA-256 hashes, never in plain text.",
        "Admin and moderation dashboard with role-based access and live stats charts.",
        "Exported as a static site and deployed to GitHub Pages by a GitHub Actions workflow on every push.",
      ],
      study: {
        problem: "Newcomers and locals in the UAE have few trustworthy ways to meet through real gatherings, and a platform that holds identity data has to be careful with it.",
        approach: "A bilingual, right-to-left-ready Next.js app on Supabase where privacy is enforced in the database: row-level security on every table, an append-only moderation log, RSVPs that cannot oversell an event, and ID numbers stored only as salted hashes.",
        learned: "Doing access control in the database instead of the page means a missed check in the interface cannot expose data. Using CSS logical properties made Arabic layouts mirror without a second stylesheet.",
        checks: "Built for a hackathon I traveled to. GitHub Actions exports it as a static site and deploys it to GitHub Pages on every push.",
      },
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Framer Motion", "Leaflet"],
      links: [
        { label: "Live demo", url: "https://kcarnage1.github.io/jiran-connect/", primary: true },
        { label: "Code", url: "https://github.com/KCarnage1/jiran-connect" },
      ],
    },
    {
      id: "nebula", repo: "Nebula", cat: "tool", year: "2026", color: "#ff7a1a", cover: "NEBULA",
      shots: [{ src: "assets/projects/nebula-1.jpg", alt: "Nebula's home screen: a sidebar of sections, a Play button, a quick-join box and favourite games" }],
      title: "NEBULA", tag: "Rust · egui",
      desc: "A fast, native Roblox launcher written in Rust. It installs and updates the client straight from Roblox's servers, then layers settings on top: FastFlags, an FPS unlocker, crosshairs and cursors, multiple accounts and crash-safe rollback.",
      highlights: [
        "Installs and updates the Roblox client from Roblox's own servers, with a checksum-verified repair that reinstalls it.",
        "FastFlag manager with a searchable catalog that shows whether Roblox's allowlist honors each flag, so you don't chase settings the client ignores.",
        "FPS unlocker with presets matched to your monitor's refresh rate; turning it off puts your original cap back.",
        "Server browser that ranks servers by ping, server FPS and how full they are, then joins the best one.",
        "Multi-account switcher with sessions encrypted by Windows DPAPI, and support for running several clients at once.",
        "Crash-safe boot: if Roblox closes right after starting, it restores the last configuration that launched, and snapshots let you roll back.",
        "Session profiles with their own flags and settings, Discord Rich Presence and a play-time history.",
        "It never injects into the game. It writes the client's documented settings files and starts the unmodified executable. An independent project, not affiliated with Roblox.",
      ],
      study: {
        problem: "Roblox's client keeps its settings in several places, and since September 2025 it only honors locally overridden FastFlags that are on an allowlist. Tweaking performance meant editing files by hand and guessing which settings still did anything.",
        approach: "A native Rust and egui launcher that downloads and updates the client itself, writes the client's documented settings files, and starts the unmodified executable. Settings live in profiles, and every flag in the catalog says whether Roblox's allowlist honors it.",
        learned: "Anything that edits another program's files has to be able to undo itself. That is why there are configuration snapshots, a checksum-verified repair and a crash-safe boot that restores the last configuration that launched.",
        checks: "GitHub Actions runs cargo test and builds the release binary on a Windows runner.",
      },
      stack: ["Rust", "egui", "reqwest", "Windows DPAPI", "GitHub Actions"],
      links: [{ label: "Code", url: "https://github.com/KCarnage1/Nebula", primary: true }, { label: "CI runs", url: "https://github.com/KCarnage1/Nebula/actions" }],
    },
    {
      id: "fnaz", repo: "FiveNightsAtZayeds", cat: "game", year: "2026", color: "#9b5cff", cover: "5 NIGHTS",
      shots: [
        { src: "assets/projects/fnaz-1.jpg", alt: "Five Nights at Zayed's main menu" },
        { src: "assets/projects/fnaz-2.jpg", alt: "The newspaper intro shown before night 1" }],
      title: "FIVE NIGHTS AT ZAYED'S", tag: "Electron · JavaScript",
      desc: "Desktop horror game: survive five nights as Rashid at Salem's Candy. A canvas and JavaScript game engine packaged with Electron, with online co-op and versus modes.",
      highlights: [
        "Custom canvas/JavaScript game engine bundled into an Electron desktop app, with builds for Windows and macOS (Intel and Apple Silicon).",
        "Online play over WebRTC peer-to-peer: co-op guards sharing one office, or guard vs. a player-controlled animatronic, joined with a 4-letter room code.",
        "In-game chat and quick messages during online matches.",
        "Locked-down preload bridge (contextBridge), so the game page never touches Node directly.",
        "Adjustable frame-rate cap, Discord Rich Presence, and a self-test mode that checks every sound and video file decodes before release.",
      ],
      study: {
        problem: "A horror game that two people can play together, with no server to run and nothing for players to set up.",
        approach: "A custom canvas and JavaScript engine packaged with Electron. Online play is peer to peer over WebRTC, joined with a four-letter room code, and the game page reaches the system only through a locked-down preload bridge.",
        learned: "Peer-to-peer play removes the server but moves the hard problems to the player's network, so the lobby, chat and quick messages had to cope with connections that drop.",
        checks: "Includes a self-test mode that checks every sound and video file decodes before a release.",
      },
      stack: ["JavaScript", "Electron", "Canvas", "WebRTC", "PeerJS", "Node.js"],
      links: [
        { label: "Download", url: "https://github.com/KCarnage1/FiveNightsAtZayeds/releases", primary: true },
        { label: "Code", url: "https://github.com/KCarnage1/FiveNightsAtZayeds" },
      ],
    },
    {
      id: "fnaz2", repo: "Five-Nights-At-Zayed-2", cat: "game", year: "2026", color: "#ff5d73", cover: "5 NIGHTS 2",
      shots: [
        { src: "assets/projects/fnaz2-1.jpg", alt: "Five Nights at Zayed's 2 main menu: four animatronics on a show stage under party bunting, with the menu on the left" },
        { src: "assets/projects/fnaz2-2.jpg", alt: "Night 1 at 12 AM: the dark hallway with a phone call at the top and buttons for seal vents, mask, light, cameras" }],
      title: "FIVE NIGHTS AT ZAYED'S 2", tag: "JavaScript · three.js",
      desc: "The sequel, playable in the browser and as a desktop app. There are no doors: survive until 6 AM with a flashlight, a mask, the cameras and a music box. Online co-op and versus modes, in 3D.",
      highlights: [
        "Plays in the browser, on phones too, and ships as desktop apps for Windows and Mac (Apple Silicon and Intel) from GitHub releases.",
        "Rooms and characters are 3D, rendered with three.js. In Versus, one player walks an animatronic in first person (WASD and mouse) while the other guards the office.",
        "Online co-op and versus run peer to peer over PeerJS, joined with a room code or an invite link.",
        "63 recorded voice lines for the characters, spoken when they reach a vent or the hall, get in or leave.",
        "Accessibility options: text size, a high-contrast HUD, shape and text cues, captions for sounds with a direction arrow, an Assist setting, rebindable keys and gamepad support.",
        "The repo includes a Rust port of the AI step function, built with wasm-bindgen and checked against cases recorded from the JavaScript version.",
        "Nights 1 and 2 are open; nights 3 to 6 are built and unlock in a later update.",
      ],
      study: {
        problem: "A horror game that scares through limited tools instead of doors, plays well on a phone as well as a PC, and can be shared with one link.",
        approach: "A JavaScript and three.js game bundled with esbuild. GitHub Pages hosts the web version and a release workflow builds the Windows and Mac apps with Electron. Co-op and Versus talk peer to peer, so there is no game server to run.",
        learned: "Giving each animatronic its own way into the office and its own speed did more for the game than any single new feature. Versus made balance a two-sided problem, so the numbers needed their own checks.",
        checks: "A tests folder of about 29 scripts covers the AI, co-op, versus, balance, audio, offline mode, mobile and more, run with tests/all.sh. GitHub Actions deploys the web version on every push to main and builds the desktop apps on each release.",
      },
      stack: ["JavaScript", "three.js", "Electron", "PeerJS", "esbuild", "Rust", "wasm-bindgen"],
      links: [
        { label: "Play live in your browser", url: "https://kcarnage1.github.io/Five-Nights-At-Zayed-2/", primary: true },
        { label: "Download", url: "https://github.com/KCarnage1/Five-Nights-At-Zayed-2/releases/latest" },
        { label: "Code", url: "https://github.com/KCarnage1/Five-Nights-At-Zayed-2" },
        { label: "CI runs", url: "https://github.com/KCarnage1/Five-Nights-At-Zayed-2/actions" },
      ],
    },
    {
      id: "ultraniko", repo: "UltraNiko-Updated", cat: "mod", year: "2026", color: "#f5c518", cover: "NIKO",
      shots: [{ src: "assets/projects/ultraniko-1.jpg", alt: "The mod's icon: a Niko plush holding a light bulb" }],
      title: "ULTRANIKO UPDATED", tag: "ULTRAKILL mod",
      desc: "A recode of an old ULTRAKILL mod that swaps the red and blue skulls, soap, rockets, torches and landmines for a Niko plush, built on top of the UltraFumos mod.",
      highlights: [
        "Reworked an older community mod so it can be used again.",
        "Replaces six in-game item types with Niko plush models while keeping all of UltraFumos' features.",
        "In-game settings through PluginConfigurator.",
        "Full credits for the original code and every 3D model, including the CC BY 4.0 licensed scans.",
      ],
      study: {
        problem: "An older ULTRAKILL mod had stopped working with current versions of the game.",
        approach: "Recoded it on top of the UltraFumos mod, swapped six item types for Niko plush models, and added in-game settings through PluginConfigurator.",
        learned: "Reviving someone else's work is mostly about credit and compatibility: the original code and every 3D model are credited, including the CC BY 4.0 licensed scans.",
        checks: "Tested in the game; there is no automated test suite.",
      },
      stack: ["Unity", "Modding", "3D assets"],
      links: [{ label: "Code", url: "https://github.com/KCarnage1/UltraNiko-Updated", primary: true }],
    },
    {
      id: "portfolio", repo: "My-Persona-Portfolio", cat: "web", year: "2026", color: "#e60012", ink: "#fff", cover: "THIS SITE",
      shots: [
        { src: "assets/projects/portfolio-1.jpg", alt: "This portfolio's main menu with the Persona 3-style calendar" },
        { src: "assets/projects/portfolio-2.jpg", alt: "The Skills screen with its hexagon chart" },
        { src: "assets/projects/portfolio-3.jpg", alt: "The Projects select screen" }],
      title: "PERSONA PORTFOLIO", tag: "Vanilla JS",
      desc: "The site you're on. A Persona 3/5-inspired portfolio in plain HTML, CSS and JavaScript, with no framework and no build step.",
      highlights: [
        "Model / View / Controller split in plain JavaScript.",
        "An animated canvas background for every section, with mouse parallax.",
        "Hash routing, so back and forward buttons and deep links like #about work.",
        "Live GitHub repository feed with a 10-minute cache.",
        "Full keyboard control (arrows, number keys, Q/E tabs, a / quick-jump menu, Esc) and reduced-motion support.",
        "A Persona 3-style calendar on the home screen that shows the real date, time of day and moon phase.",
      ],
      study: {
        problem: "A portfolio that feels like something and still loads fast, works by keyboard and passes accessibility checks.",
        approach: "Plain HTML, CSS and JavaScript with no framework. The wallpaper is drawn in a Web Worker on an OffscreenCanvas, screens are built ahead of time while the browser is idle, and the three looks share one layout through CSS variables.",
        learned: "Most of the work was measuring. Profiling showed one animation library and one full-screen canvas causing nearly all the stutter, and moving each off the main thread fixed more than any amount of tuning inside it.",
        checks: "Playwright smoke tests and an axe-core accessibility scan run in GitHub Actions on every push, across all three looks, desktop and mobile.",
      },
      stack: ["HTML", "CSS", "JavaScript", "Canvas", "GSAP", "GitHub API"],
      links: [{ label: "Code", url: "https://github.com/KCarnage1/My-Persona-Portfolio", primary: true }, { label: "CI runs", url: "https://github.com/KCarnage1/My-Persona-Portfolio/actions" }],
    },

    {
      id: "task-manager", repo: "cloud-task-manager", cat: "web", year: "2026", color: "#2dd4bf", cover: "TASKS",
      shots: [
        { src: "assets/projects/task-manager-1.jpg", alt: "The task board with Waiting, In progress and Finished columns" },
        { src: "assets/projects/task-manager-2.jpg", alt: "The same board in dark mode" },
        { src: "assets/projects/task-manager-3.jpg", alt: "The edit dialog for a task" }],
      title: "CLOUD TASK MANAGER", tag: "Java · JavaScript",
      desc: "Full-stack task manager with user accounts, task creation and status tracking. A Java backend with no framework serves a plain HTML, CSS and JavaScript front end, with deployment files for a cloud VM.",
      highlights: [
        "Accounts with PBKDF2 password hashing, hashed server-side sessions in HttpOnly SameSite cookies, and login rate limiting.",
        "Access control: every query is scoped to the signed-in user, and someone else's task answers 404 so IDs can't be probed.",
        "Server-side validation with a message per field, JSON-only bodies capped at 64 KB, and a strict Content-Security-Policy.",
        "Every status change is recorded with a timestamp and shown in the task's history.",
        "21 automated checks, including HTTP tests for sessions, cross-site requests, rate limits and cross-user access.",
        "Dockerfile, systemd unit and Caddy config for a cloud VM. Built and tested locally; the deployment files are untested on a real VM.",
      ],
      study: {
        problem: "A person or small team needs private task boards with accounts, without running a framework or a database server.",
        approach: "A Java backend using only the JDK and a plain JavaScript front end. Data is one JSON file written atomically. Passwords use PBKDF2, sessions are stored as hashes, every query is scoped to the signed-in user, and sign-ins are rate limited.",
        learned: "Writing the security tests changed the design: if a test can't prove one user cannot reach another's tasks, the code isn't finished. The deployment files are written but have not been run on a real VM yet.",
        checks: "21 tests, the last eight against the running server over HTTP. GitHub Actions runs them and builds the Docker image on every push.",
      },
      stack: ["Java 21", "JDK HTTP server", "JavaScript", "HTML", "CSS", "Docker", "systemd", "Caddy"],
      links: [{ label: "Code", url: "https://github.com/KCarnage1/cloud-task-manager", primary: true }, { label: "CI runs", url: "https://github.com/KCarnage1/cloud-task-manager/actions" }],
    },
    {
      id: "backup-tool", repo: "cloud-backup-tool", cat: "tool", year: "2026", color: "#38bdf8", cover: "BACKUP",
      shots: [{ src: "assets/projects/backup-tool-1.jpg", alt: "Terminal output: a backup pass, a failed upload retried with backoff, then a restore" }],
      title: "CLOUD BACKUP TOOL", tag: "Python",
      desc: "Watches a folder, compresses new and changed files and uploads them on a schedule. It keeps a log and retries failed uploads, so nothing gets lost quietly.",
      highlights: [
        "Change detection by size and modification time first, then SHA-256, so a touched but unchanged file isn't uploaded again.",
        "Retries with capped exponential backoff and jitter. A file that still fails stays queued with its last error and is retried on the next pass.",
        "Storage is pluggable: any folder, or an S3-compatible server such as a self-hosted MinIO. No paid service needed.",
        "Restore checks each file against the SHA-256 stored with it and refuses paths that would escape the restore folder.",
        "Found and fixed two failure-handling bugs by running it against broken storage; both have regression tests.",
        "30 tests, including the S3 backend against a mocked server.",
      ],
      study: {
        problem: "Backups that fail without telling anyone are worse than no backups.",
        approach: "Compare files by size and modification time and only hash when those differ, gzip each changed file, upload with exponential backoff, and keep anything that still fails queued in a state file written atomically. Restore verifies a SHA-256 for every file.",
        learned: "The bugs came from the failure paths, not the happy path: a cleanup step that raised inside an error handler skipped the retries, and a catch-all mislabelled storage errors. Each one got a regression test.",
        checks: "A pytest suite covers change detection, retries, restore round trips, corrupted and malicious files, the command line and the S3 backend against a mocked server. GitHub Actions runs it.",
      },
      stack: ["Python 3.11", "gzip", "SHA-256", "TOML", "S3 API", "pytest"],
      links: [{ label: "Code", url: "https://github.com/KCarnage1/cloud-backup-tool", primary: true }, { label: "CI runs", url: "https://github.com/KCarnage1/cloud-backup-tool/actions" }],
    },
    {
      id: "monitoring", repo: "server-monitoring-dashboard", cat: "web", year: "2026", color: "#4ade80", cover: "MONITOR",
      shots: [
        { src: "assets/projects/monitoring-1.jpg", alt: "The dashboard showing alerts, CPU with per-core load, and memory" },
        { src: "assets/projects/monitoring-2.jpg", alt: "Network and disk activity charts above the disk space bars" }],
      title: "SERVER MONITORING DASHBOARD", tag: "Python · JavaScript",
      desc: "Tracks CPU, memory and disk usage on a server and shows it as live charts in the browser. Python collects the data; the front end is plain JavaScript, HTML and CSS drawing to canvas.",
      highlights: [
        "Readings stream to the page over Server-Sent Events, and the header says Live, Paused or Stale if readings stop.",
        "Each metric shows OK, WARN or CRIT as a word as well as a colour, and alerts come first on the page.",
        "Read-only image filesystems are left out, because they are always full and would raise permanent false alarms.",
        "Binds to localhost by default, refuses a public address without a token, checks the Host header against DNS rebinding, and sends a strict CSP.",
        "Charts are drawn on canvas with no libraries, with text summaries for screen readers.",
        "25 Python tests and 7 JavaScript tests.",
      ],
      study: {
        problem: "Seeing one machine's CPU, memory, disk and network at a glance without installing an agent, an account or a cloud service.",
        approach: "Python reads the numbers with psutil and streams them over Server-Sent Events to a canvas front end with no libraries. It binds to localhost, refuses a public address without a token, checks the Host header and sends a strict Content-Security-Policy.",
        learned: "Real machines break naive assumptions: read-only image filesystems are always full and caused permanent false alarms, and a strict CSP blocked inline styles until widths were set through the DOM.",
        checks: "25 Python tests and 7 JavaScript tests, run by GitHub Actions.",
      },
      stack: ["Python", "psutil", "Server-Sent Events", "JavaScript", "Canvas", "HTML", "CSS"],
      links: [{ label: "Code", url: "https://github.com/KCarnage1/server-monitoring-dashboard", primary: true }, { label: "CI runs", url: "https://github.com/KCarnage1/server-monitoring-dashboard/actions" }],
    },
    {
      id: "library", repo: "library-management-system", cat: "tool", year: "2026", color: "#fb923c", cover: "LIBRARY",
      shots: [{ src: "assets/projects/library-1.jpg", alt: "Terminal output: listing books, borrowing, a refused second copy, an invalid ISBN and a return" }],
      title: "LIBRARY MANAGEMENT SYSTEM", tag: "Java · C++",
      desc: "Command-line desk for books, members and loans, built around object-oriented design with file-based storage. The core rules were also rewritten in C++ to compare structure and memory handling.",
      highlights: [
        "Rules in one class: 14-day loans, 3 books per member, 25 cent a day late fee capped at $10, and overdue books block new loans.",
        "ISBN-10 and ISBN-13 with check-digit validation.",
        "Tab-separated storage written to a temp file and moved into place, so a crash can't leave a half-written catalogue.",
        "The C++20 port uses value types and RAII with no raw new, and runs clean under AddressSanitizer and UBSan.",
        "11 Java tests and 8 C++ tests share the same scenarios; CI runs both.",
      ],
      study: {
        problem: "Comparing two languages fairly means writing the same rules twice and proving they behave the same.",
        approach: "The full program in Java with file-based storage and atomic saves, and the core rules rewritten in C++20 with value types and no raw new. Both pass the same scenarios in their own test suites.",
        learned: "The port made one difference obvious: a reference into a Java collection stays valid, while a reference into a C++ vector only lasts until the next change, so the C++ tests copy what they need before borrowing again.",
        checks: "11 Java tests and 8 C++ tests share the same scenarios, and the C++ suite is also run under AddressSanitizer and UBSan. GitHub Actions runs both suites.",
      },
      stack: ["Java 21", "C++20", "CMake", "ASan / UBSan"],
      links: [{ label: "Code", url: "https://github.com/KCarnage1/library-management-system", primary: true }, { label: "CI runs", url: "https://github.com/KCarnage1/library-management-system/actions" }],
    },
  ],

  hiddenRepos: ["KCarnage1"],
  langColors: { JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Java: "#b07219", "C++": "#f34b7d", "C#": "#178600", C: "#555", HTML: "#e34c26", CSS: "#663399", Shell: "#89e051", Lua: "#000080", Luau: "#00a2ff", Dockerfile: "#384d54", "Jupyter Notebook": "#DA5B0B", PHP: "#4F5D95" },

  skills: [
    { group: "Languages", blurb: "What I write code in.", items: [
      { name: "Python", short: "Python", v: 75, uses: ["backup-tool", "monitoring"] },
      { name: "Java", short: "Java", v: 70, uses: ["task-manager", "library"] },
      { name: "JavaScript", short: "JS", v: 72, uses: ["fnaz", "portfolio", "monitoring", "task-manager"] },
      { name: "TypeScript", short: "TS", v: 58, uses: ["jiran-connect"] },
      { name: "HTML · CSS", short: "HTML/CSS", v: 78, uses: ["portfolio", "jiran-connect", "task-manager", "monitoring"] },
      { name: "C++", short: "C++", v: 60, uses: ["library"] }] },
    { group: "Cloud & Systems", blurb: "Where the code runs and how it gets there.", items: [
      { name: "Git & GitHub", short: "Git", v: 78, uses: ["jiran-connect", "fnaz", "ultraniko", "portfolio", "task-manager", "backup-tool", "monitoring", "library"] },
      { name: "Linux Command Line", short: "Linux", v: 65, uses: ["backup-tool", "monitoring", "task-manager"] },
      { name: "Cloud Virtual Machines", short: "VMs", v: 62, uses: ["task-manager"] },
      { name: "Cloud Storage", short: "Storage", v: 58, uses: ["backup-tool"] },
      { name: "Supabase · PostgreSQL", short: "Postgres", v: 55, uses: ["jiran-connect"] },
      { name: "Networking Basics", short: "Network", v: 50, uses: ["fnaz", "monitoring"] }] },
    { group: "Building", blurb: "The kinds of things I make.", items: [
      { name: "Full-Stack Web Apps", short: "Full-stack", v: 70, uses: ["jiran-connect", "task-manager", "monitoring"] },
      { name: "React · Next.js", short: "React", v: 58, uses: ["jiran-connect"] },
      { name: "Desktop Apps (Electron)", short: "Desktop", v: 60, uses: ["fnaz"] },
      { name: "Backend Systems", short: "Backend", v: 62, uses: ["task-manager", "monitoring"] },
      { name: "Automation & Scripting", short: "Scripts", v: 70, uses: ["backup-tool"] },
      { name: "Game Modding", short: "Modding", v: 55, uses: ["ultraniko"] }] },
  ],
  rank: v => (v >= 80 ? 5 : v >= 70 ? 4 : v >= 60 ? 3 : v >= 50 ? 2 : 1),

  about: [
    { h: "Who I am", items: [
      "I'm an undergraduate majoring in **Information Technology,** mostly interested in **software development and cloud engineering.** I like knowing what actually happens behind an app, from the code you see on screen to the servers keeping it online.",
      "I learn best by **building something, breaking it, and working out why it broke.** Most of what I know came from small projects where I got stuck, looked things up, and eventually got them working.",
    ] },
    { h: "What I've built", items: [
      "Lately I've been shipping bigger things: **Jiran Connect,** a bilingual community platform built with Next.js and Supabase, **Nebula,** a Roblox launcher written in Rust, and **Five Nights at Zayed's** with its sequel, desktop horror games with online multiplayer.",
      "Alongside those are four smaller systems, each with its own repo and tests: a **cloud task manager** with a Java backend, an **automated backup tool** in Python, a **server monitoring dashboard** with live charts, and a **library management system** in Java that I rewrote in C++ to compare the two. Building the backup tool taught me to test against broken storage, because that's where the bugs were.",
    ] },
    { h: "How I work", items: [
      "I'd say **problem-solving and consistency** are my strongest qualities. When something breaks, I'd rather find the real cause than patch over it, even if that takes longer.",
      "I also value **curiosity, independent learning, clear communication and teamwork,** and I help others when I can.",
      { quote: "The important thing is not to stop questioning.", by: "Albert Einstein" },
    ] },
    { h: "Right now", items: [
      "I'm building up my fundamentals in **cloud engineering:** how applications get deployed, scaled and kept secure. Next I want to deploy a web app from start to finish with automated deployment and monitoring, so I practise this in a real setup instead of only reading about it.",
      "Outside of code I like **gaming,** because a good game is a long series of problems to figure out, and **swimming,** which keeps me active and clears my head.",
    ] },
  ],

  themes: [
    { id: "p5", name: "Persona 5", short: "P5", color: "#e60012", boot: ["TAKE YOUR TIME", "Welcome"], song: "assets/music/beneath-the-mask.mp3" },
    { id: "p5r", name: "Persona 5 Royal", short: "P5R", color: "#e60012", boot: ["CURTAIN UP", "Showtime"], song: "assets/music/last-surprise.mp3" },
    { id: "p3r", name: "Persona 3 Reload", short: "P3R", color: "#2160f0", boot: ["DARK HOUR", "11:59 PM"], song: "assets/music/color-your-night.mp3" },
  ],
  music: [
    { title: "Beneath the Mask", artist: "Persona soundtrack", src: "assets/music/beneath-the-mask.mp3" },
    { title: "Last Surprise", artist: "Persona soundtrack", src: "assets/music/last-surprise.mp3" },
    { title: "Color Your Night", artist: "Persona soundtrack", src: "assets/music/color-your-night.mp3" },
  ],

  traits: [
    { n: "I", name: "Problem-solving", line: "When something breaks, I'd rather find the real cause than patch over it, even if that takes longer." },
    { n: "II", name: "Consistency", line: "Most of what I know came from small projects: get stuck, look it up, get it working." },
    { n: "III", name: "Curiosity", line: "I like knowing what actually happens behind an app, from the code on screen to the server keeping it online." },
    { n: "IV", name: "Teamwork", line: "Clear communication, and helping others when I can." },
  ],

  pref(key, fallback) { try { const v = localStorage.getItem("pf:" + key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
  setPref(key, v) { try { localStorage.setItem("pf:" + key, JSON.stringify(v)); } catch {} },

  async fetchRepos() {
    const skip = new Set([...this.hiddenRepos, ...this.projects.map(p => p.repo).filter(Boolean)].map(s => s.toLowerCase()));
    const keep = list => list.filter(r => !skip.has(r.name.toLowerCase()));
    const key = "repos:" + this.githubUser, ttl = 6e5;
    try {
      const c = JSON.parse(sessionStorage.getItem(key) || "null");
      if (c && Date.now() - c.t < ttl) return { repos: keep(c.repos), live: true };
    } catch {}
    try {
      const res = await fetch(`https://api.github.com/users/${this.githubUser}/repos?per_page=100&sort=pushed`);
      if (!res.ok) throw new Error(res.status);
      const all = (await res.json()).filter(r => !r.fork).map(r => ({
        name: r.name, full_name: r.full_name, html_url: r.html_url, description: r.description,
        language: r.language, stargazers_count: r.stargazers_count, pushed_at: r.pushed_at, homepage: r.homepage,
      }));
      try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), repos: all })); } catch {}
      return { repos: keep(all), live: true };
    } catch { return { repos: [], live: false }; }
  },
};
