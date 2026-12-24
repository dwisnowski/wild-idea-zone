export const SITE_DOMAIN = "wildideazone.com";

export type ProjectStatus = "idea" | "building" | "live";

export interface ProjectHighlight {
  title: string;
  text: string;
}

export interface Project {
  /** Used in the URL: /projects/:slug */
  slug: string;
  title: string;
  tagline: string;
  /** Separate paragraphs with a blank line */
  description: string;
  highlights?: ProjectHighlight[];
  repoUrl?: string;
  /** Lowercase, hyphenated, e.g. "electronics", "3d-printing", "home-lab" */
  tags: string[];
  status: ProjectStatus;
  /** "robots" links to https://robots.wildideazone.com */
  subdomain?: string;
  /** Path under public/ or an absolute URL — card / primary shot */
  image?: string;
  /** Extra screenshots on the project detail page (paths under public/) */
  images?: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "inkboard",
    title: "Inkboard",
    tagline: "A pen-and-touch month calendar for a big Windows studio screen: write with the stylus, stamp icons and labels with your finger.",
    description: `Inkboard is a wall calendar for a large touchscreen that also has a pen. Leave Auto mode on: the pen always lays down pressure-aware ink on a day cell, and a finger stamp places the selected icon. Switch to Label to tap a day and drop a short text note.

Everything lives in the browser on that machine — strokes, stickers, and labels persist in localStorage — so the studio PC keeps the board without an account or cloud sync. Erase, undo, clear a day, and drag stickers or labels when you rearrange the month.

It is a Wild Idea Zone project hosted on Cloudflare Workers at inkboard.wildideazone.com, gated with Cloudflare Access for the household.`,
    highlights: [
      {
        title: "Pen ink",
        text: "Pointer Events treat the stylus as ink, with pressure-aware strokes on each day cell.",
      },
      {
        title: "Touch icons and labels",
        text: "Fingers stamp calendar icons and place short text labels; drag to move, double-tap to remove.",
      },
      {
        title: "Auto input mode",
        text: "Default mode keeps pen writing and touch placing so the wall display needs almost no mode switching.",
      },
      {
        title: "Local persistence",
        text: "The month board saves in the browser on the studio computer — no account required.",
      },
    ],
    tags: ["calendar", "pen", "touch", "web", "studio"],
    status: "live",
    subdomain: "inkboard",
    repoUrl: "https://github.com/dwisnowski/inkboard",
    image: "/projects/inkboard/calendar.jpg",
    featured: true,
  },
  {
    slug: "pika",
    title: "Pika",
    tagline: "A BeagleBone Black monitor for one 120 V line: voltage trend, sag and swell events, and a live scope.",
    description: `Pika watches a single 120 V, 60 Hz line-to-neutral channel so you can tell whether a voltage problem looks like a utility issue or an electrician issue. A ZMPT101B scales the mains into an AD7606, and the board's PRU samples that ADC on a hard real-time loop. It is not a certified power-quality meter.

The datalogger turns that stream into sag and swell events, a continuous voltage trend, and the records behind flicker notes. A web UI on the board shows system health, live stats, the trend, and a scope.`,
    highlights: [
      {
        title: "Real-time sampling",
        text: "PRU firmware samples the AD7606 from 10 samples per second up to 180 kS/s and streams samples through a DDR ring.",
      },
      {
        title: "Sag and swell events",
        text: "One-cycle RMS sags below 90% of nominal and swells above 110% are logged, with a waveform snapshot around each event.",
      },
      {
        title: "Voltage trend",
        text: "Continuous points about every 200 ms, plus a 10-minute min, average, and max rollup for longer context.",
      },
      {
        title: "Flicker notes",
        text: "A later note that the lights blinked is searched against a couple of minutes of the trend and the event index.",
      },
      {
        title: "Live scope",
        text: "The oscilloscope view streams the waveform, and the sample-rate control changes the physical ADC rate.",
      },
    ],
    tags: ["beaglebone", "power-quality", "embedded"],
    status: "live",
    subdomain: "pika",
    repoUrl: "https://github.com/dwisnowski/Pika-pika",
    image: "/projects/pika/dashboard.jpg",
  },
  {
    slug: "hypersync",
    title: "HyperSync",
    tagline: "High-speed softball motion analysis, base-running timing, and team stats from a Raspberry Pi in the dugout.",
    description: `HyperSync captures short clips at 120 fps from an Arducam OV9281 global-shutter camera, then lets you scrub, annotate, and compare throws, pitches, and swings frame by frame. It runs on a Raspberry Pi 5 that brings its own field Wi-Fi, so any phone or tablet at the park can open the review app.

Every player has a teammate profile that ties their clips, splits, and batting stats together.

The admin side covers access roles (admin, coach, and family viewers or editors, with optional remote access through Cloudflare), full backup and restore, clip export to a phone's photo library, over-the-air firmware updates for the radar nodes, and one-click software updates. A gamepad can also drive capture and review hands-free.`,
    highlights: [
      {
        title: "High-speed capture",
        text: "120 fps monochrome global-shutter video, saved in a frame-accurate format so review never skips a frame.",
      },
      {
        title: "Frame-by-frame review",
        text: "Scrub, annotate, and compare clips side by side, with in-browser pose tracking for pitching and swing mechanics.",
      },
      {
        title: "Base-running timing",
        text: "Battery-powered ESP32-C6 radar nodes on each base time every split and announce personal bests out loud.",
      },
      {
        title: "Instincts simulator",
        text: "An interactive defensive drill for practicing where each fielder should be and how to read live balls, using the team's own roster.",
      },
      {
        title: "In-game stats",
        text: "Batting lineups, pitch-by-pitch at-bats, and quality at-bat tracking across games and tournaments.",
      },
      {
        title: "Built for the field",
        text: "Role-based access, backup and restore, over-the-air firmware updates, and hands-free gamepad control.",
      },
    ],
    tags: ["softball", "computer-vision", "raspberry-pi", "esp32", "radar", "sports-tech"],
    status: "live",
    subdomain: "hypersync",
    repoUrl: "https://github.com/dwisnowski/HyperSync",
    image: "/projects/hypersync/base-timing.png",
  },
  {
    slug: "morse-code-trainer",
    title: "Morse Code Trainer",
    tagline: "Learn CW on a PCB-style dichotomous Morse chart: key dits and dahs, drill ham shorthand, and listen to real-world cadences.",
    description: `An interactive take on the Trainer Card Pro: a vector PCB card that lays out every letter, digit, and prosign as a dit/dah decision tree. Hold Space or the on-screen key and the LED path lights up as you send, with a Web Audio CW tone (or mute it for silent practice).

Practice mode turns common CW shorthand (abbreviations, Q-codes, signal reports, and full QSO lines) into Monkeytype-style send drills with WPM, accuracy, and a list of the characters you missed. Listen mode keys phrases for you at 5 to 30 WPM with standard or Farnsworth timing, different fists, and contest or ragchew cadences.

It runs entirely in the browser, works on a phone, and saves settings and personal bests locally.`,
    highlights: [
      {
        title: "Dichotomous chart",
        text: "A canvas PCB card covering A–Z, 0–9, and the AR, BT, KN, and SK prosigns, with the keyed path lit in green dits and red dahs.",
      },
      {
        title: "Free key",
        text: "Hold-to-key or tap Dit / Dah, with timing-based decoding, a live decoded message, and Record / Play to audit your fist.",
      },
      {
        title: "Practice drills",
        text: "Send CW shorthand and QSO phrases by phrase count or time, with stop-on-error, typo feedback, hints, and a WPM-over-time chart.",
      },
      {
        title: "Listen mode",
        text: "Hear and watch phrases keyed with PARIS or Farnsworth timing, iambic, bug, or straight-key fists, and a to-scale rhythm strip.",
      },
      {
        title: "Code chart",
        text: "On wide screens, a live reference chart highlights what you keyed, what is playing, and what to send next. Click any row to hear it.",
      },
    ],
    tags: ["ham-radio", "morse-code", "web-audio", "education"],
    status: "live",
    subdomain: "morse",
    repoUrl: "https://github.com/dwisnowski/morse-code-trainer",
    image: "/projects/morse-code-trainer/free-key.jpg",
    featured: true,
  },
  {
    slug: "boing-boing",
    title: "Boing Boing",
    tagline: "A physics downhill racer: launch a spring-footed robot down jagged mountains and limp across the finish, even as a tin head.",
    description: `A browser game inspired by Kamikaze Robots. Your robot bounces down procedurally generated mountains, and landing feet-down on the slope keeps the momentum going. Holding the brace steadies your spin but bleeds speed, and a well-timed pump right before impact triggers a BOOST BOING.

Bad landings rip off limbs one at a time: arm, arm, leg, leg. With only a torso left, the next slam launches the tin head free, and the run ends when it hits the ground.

Climb the tournament ladder or take a quick race, and spend the microchips you earn on upgrades.`,
    highlights: [
      {
        title: "Spring physics",
        text: "Feet-down landings bounce and build speed, while crashes tumble the robot down the slope.",
      },
      {
        title: "Limb loss",
        text: "Each bad landing sheds an arm or leg, ending in a desperation tin-head launch.",
      },
      {
        title: "Tournament and quick race",
        text: "A ladder of mountain stages with progress saved locally, or a single random mountain.",
      },
      {
        title: "Upgrades",
        text: "Spend microchips on Stamina, Spin, Jump Springs, and Explosion.",
      },
    ],
    tags: ["game", "physics", "canvas"],
    status: "live",
    subdomain: "boing",
    repoUrl: "https://github.com/dwisnowski/boing-boing",
    image: "/projects/boing-boing/race.jpg",
  },
  {
    slug: "kernelchaos",
    title: "KernelChaos",
    tagline: "Family Boggle across phones and the TV — short join codes, chaos scoring, and a living-room spectator screen.",
    description: `KernelChaos is a browser hub for family games you play from different couches and different networks. The first title is multiplayer Boggle: create a room, share a four-character code or QR link, pick a display name, and you are in — no accounts, no install.

The host chooses a 4×4, 5×5, or 6×6 board and a 60-, 90-, or 120-second round. Everyone sees the same letters and the same clock. Drag adjacent tiles to spell words; the server checks paths, dictionary validity, and scores.

Chaos scoring piles on bonuses for length, winding or straight paths, unique finds, speed, clutch timing, rare letters, and board coverage, with badges and sound cues as you go. A dedicated TV spectator view keeps the living-room screen honest mid-round — word counts and anonymous Chaos hits only — then reveals rankings, length pies, and a cloud of long words nobody found. A Hall of Fame tracks global records across rooms.`,
    highlights: [
      {
        title: "Shared rooms",
        text: "Four-character codes and QR links drop phones into the same lobby; the host sets board size and round length.",
      },
      {
        title: "Chaos scoring",
        text: "Length is only the start — path shape, uniqueness, speed, clutch timing, rare letters, and coverage stack bonus badges.",
      },
      {
        title: "Phone play",
        text: "Large touch targets and drag-to-select on 4×4, 5×5, or 6×6 boards, with Web Audio cues as words land.",
      },
      {
        title: "TV spectator",
        text: "A living-room layout shows the board, timer, word counts, and anonymous Chaos hits while scores stay hidden until results.",
      },
      {
        title: "Round results",
        text: "Winner banners, ranked scores, word-length pies, a missed-word cloud, and a Hall of Fame for global records.",
      },
    ],
    tags: ["games", "multiplayer", "web", "family"],
    status: "live",
    subdomain: "kernelchaos",
    repoUrl: "https://github.com/dwisnowski/KernelChaos",
    image: "/projects/kernelchaos/lobby.jpg",
    images: [
      "/projects/kernelchaos/phone-play.jpg",
      "/projects/kernelchaos/tv-play.jpg",
      "/projects/kernelchaos/tv-results.jpg",
    ],
    featured: true,
  },
  {
    slug: "music-mind",
    title: "Music Mind",
    tagline: "Practice, write, and play piano games in the browser — MusicXML, MIDI, Listen playback, and key lights for a Williams digital grand.",
    description: `Music Mind is a piano practice desk that grew past wait-for-me drills. Load MusicXML (or browse MuseTrainer and Arabesque public-domain catalogs), work a Simply Piano–style Feedback loop with a vertical cursor and on-screen 88-key hints, then switch into Write to author or edit scores by playing — step entry or live metronome recording, song-form templates, local drafts, and Open in Practice.

Listen plays the score with optional player-piano MIDI so the instrument sounds the part, plus dual-channel Williams key lights for treble and bass. Mini-games train timing and reading without a full score: Falling Lights (L/R orbs on C3/C5), Echo Ghost (hear a phrase, play it back), and Balloon Pop (Easy/Medium/Hard note and chord sky-pop). Desktop Chrome/Edge use Web MIDI; iPad uses a Capacitor shell with CoreMIDI.`,
    highlights: [
      {
        title: "Feedback practice",
        text: "Wait-for-me mode advances only on the correct note or chord, with hints, hand filters, and piano edge-key controls.",
      },
      {
        title: "Write mode",
        text: "Step or live entry into an editable score, song-form scaffolds, IndexedDB drafts, MusicXML download, and Open in Practice.",
      },
      {
        title: "Listen + lights",
        text: "Score playback with optional MIDI out to the piano, plus treble/bass Williams LED channels discovered by a channel sweep.",
      },
      {
        title: "Mini-games",
        text: "Falling Lights, Echo Ghost, and Balloon Pop for two-hand timing, echo memory, and note/chord reading.",
      },
      {
        title: "Score libraries",
        text: "Bundled Quick start samples plus remote MuseTrainer and Arabesque public-domain catalogs over the network.",
      },
      {
        title: "MIDI + iPad",
        text: "Web MIDI on desktop; Capacitor + CoreMIDI with Bluetooth pairing for practice at the music stand.",
      },
    ],
    tags: ["music", "midi", "education", "web", "games"],
    status: "live",
    subdomain: "musicmind",
    repoUrl: "https://github.com/dwisnowski/music-mind",
    image: "/projects/music-mind/practice.jpg",
    images: [
      "/projects/music-mind/write.jpg",
      "/projects/music-mind/balloon-pop.jpg",
      "/projects/music-mind/falling-lights.jpg",
    ],
    featured: true,
  },
  {
    slug: "perfectpark",
    title: "PerfectPark",
    tagline: "ESP32 garage parking sensors plus a dad-friendly guide to building software with Grok Build (formerly Cursor) on Windows or Mac.",
    description: `PerfectPark watches ultrasonic sensors on an ESP32-S3 and serves a live parking dashboard on your home Wi-Fi. The repo also ships a static teaching site that walks a non-developer through Grok Build basics (the AI coding app formerly named Cursor), staged rebuild prompts, and safe “add a feature” requests.

The hardware path covers multi-spot HC-SR04 sensing, captive-portal Wi-Fi setup, a JSON status API, and LAN OTA updates. The guide path is dual-platform: every install, build, flash, and serial step shows Windows and Mac commands side by side.`,
    highlights: [
      {
        title: "AI teaching guide",
        text: "Copy-paste Grok Build prompts to scaffold, rebuild, and extend the project without memorizing every file.",
      },
      {
        title: "Windows and Mac",
        text: "Makefile targets and guide commands stay paired so dad never has to translate Mac-only steps.",
      },
      {
        title: "Live garage dashboard",
        text: "Phone-friendly status cards poll /api/status for empty, approaching, parked, and too-close states.",
      },
      {
        title: "Home Wi-Fi setup",
        text: "First-boot captive portal joins the house network and advertises the dashboard over mDNS.",
      },
      {
        title: "LAN OTA",
        text: "Trusted-network firmware and dashboard uploads after the first USB flash.",
      },
    ],
    tags: ["esp32", "iot", "education", "ai", "garage", "sensors"],
    status: "live",
    subdomain: "perfectpark",
    repoUrl: "https://github.com/dwisnowski/PerfectPark",
    image: "/projects/perfectpark/guide.jpg",
  },
  {
    slug: "multiball-manor",
    title: "Multiball Manor",
    tagline:
      "A browser pinball cabinet collection: multi-level playfields, Magnific artwork, and HID gamepads for flippers and rumble.",
    description: `Multiball Manor is a web pinball workshop. Each machine is defined as JSON under public/machines/: layers, ramps, wireforms, bumpers, kickers, and magnets. Matter.js drives the physics; art comes from Magnific prompt packs per theme.

Play in Chrome or Edge with keyboard or a standard USB gamepad. The collection gallery links back to the Wild Idea Zone hub; future themes drop in as new machine folders.`,
    highlights: [
      {
        title: "Machine collection",
        text: "Data-driven tables you can add without rewriting code — clone a Stern-style template and swap Magnific art.",
      },
      {
        title: "Multi-level playfields",
        text: "Ramp transfers move the ball between main and upper levels like modern Stern layouts.",
      },
      {
        title: "HID-ready",
        text: "Gamepad buttons map to flippers and launch; rumble fires on bumpers, launch, and drain.",
      },
    ],
    tags: ["games", "pinball", "magnific", "hid", "matter-js"],
    status: "building",
    subdomain: "multiball",
    repoUrl: "https://github.com/dwisnowski/Multiball-Manor",
  },
  {
    slug: "optimus-maximus-primimus",
    title: "Optimus Maximus Primimus",
    tagline:
      "Primes on a linear chart with brush zoom, slope fits, Ulam spiral, Goldbach comet, gap melody, and a toy RSA lock.",
    description: `A single-page browser lab for playing with the first N primes (up to 2,000). Plot pₙ or the gaps between neighbors, drag across either chart to zoom a window of indices, and compare global versus window slope lines — least squares, endpoints, Theil–Sen, or classical approximations from the prime number theorem.

Below the main chart, an Ulam spiral lights up primes on a square grid, a Goldbach “comet” counts two-prime sums for even numbers, Web Audio turns gaps into a melody tied to your zoom window, and a tiny RSA demo walks through encrypting a message with modulus 33. The app ships as static assets on a Cloudflare Worker at primes.wildideazone.com.`,
    highlights: [
      {
        title: "Brush-to-zoom charts",
        text: "Value or gap series with paired residual view; slopes refit to the selected index window.",
      },
      {
        title: "Slope algorithms",
        text: "OLS, endpoints, Theil–Sen, n ln n, and Cipolla curves with live equations and footnotes.",
      },
      {
        title: "Ulam spiral",
        text: "Square spiral layout with glowing primes, hover readout, and particle motion on the diagonals.",
      },
      {
        title: "Goldbach comet",
        text: "Partition counts for even integers, color-coded by residue mod 6.",
      },
      {
        title: "Gap melody",
        text: "Larger gaps play higher notes from the chart window or full N via Web Audio.",
      },
      {
        title: "Tiny RSA lock",
        text: "p = 3, q = 11, modulus 33 — stepped encrypt/decrypt on a mod-33 ring with a leak note for small n.",
      },
    ],
    tags: ["mathematics", "primes", "visualization", "web-audio", "education", "cloudflare-workers"],
    status: "building",
    subdomain: "primes",
    repoUrl: "https://github.com/dwisnowski/optimus-maximus-primimus",
    image: "/projects/optimus-maximus-primimus/chart.jpg",
  },
  {
    slug: "ink-board",
    title: "Inkboard",
    tagline:
      "Pen-and-touch studio calendar for a large wall screen — pressure ink, icon stamps, labels, and optional family sync.",
    description: `Inkboard is a month calendar built for a Windows studio touchscreen with a pen. Pressure-aware ink lands on any day; fingers stamp icons or place text labels. Auto mode (the default) keeps the pen drawing while touch places the selected icon.

Public wall use saves in the browser on that device. Family sync uses Cloudflare Access email OTP and shared boards in D1 so everyone sees the same month across devices. Export PDF, backup, year zoom, and erase tools round out day-to-day studio use.`,
    highlights: [
      {
        title: "Pen and touch",
        text: "Auto mode: stylus always inks, finger stamps icons or drops labels on days.",
      },
      {
        title: "Studio wall",
        text: "Month, day, and year views sized for a large display with sounds and light/dark themes.",
      },
      {
        title: "Family sync",
        text: "Sign in with Access OTP; admins manage families and member emails in D1.",
      },
      {
        title: "Local-first",
        text: "Unsigned sessions keep the board in localStorage on that browser.",
      },
      {
        title: "Export",
        text: "Month PDF export and backup for offline archives.",
      },
    ],
    tags: ["calendar", "touch", "cloudflare-workers", "nextjs", "d1"],
    status: "live",
    subdomain: "inkboard",
    repoUrl: "https://github.com/dwisnowski/inkboard",
    image: "/projects/ink-board/calendar.jpg",
  },
  {
    slug: "cookie-finder",
    title: "Cookie Finder",
    tagline:
      "Orange Pi Zero 2W thermal camera rig — live heat-seek stream, detection modes, and a Rust pan/tilt daemon.",
    description: `Cookie Finder captures USB thermal video on an Orange Pi Zero 2W, processes frames for heat signatures in real time, and serves an MJPEG stream plus WebSocket control panel. Modes span heat-seeker highlights, clusters, motion, palettes, thresholding, YOLO, optical flow, and isotherm bands.

A Rust cookie-finder-ctl daemon drives stepper pan/tilt and gamepad input over a Unix socket; the Python web tier stays in charge of the camera pipeline. Optional Wi‑Fi AP mode, mDNS, systemd services, and a Cloudflare Tunnel can expose the panel at cookie-finder.wildideazone.com when the board is online.`,
    highlights: [
      {
        title: "Thermal stream",
        text: "UVC camera pipeline with live MJPEG and keyboard-driven detection modes.",
      },
      {
        title: "Heat modes",
        text: "Seeker, cluster, motion, palette, threshold, YOLO, flow, and isotherm overlays.",
      },
      {
        title: "Rust gimbal",
        text: "cookie-finder-ctl daemon for motors and gamepad control; cross-compiled from a Mac.",
      },
      {
        title: "Field Wi‑Fi",
        text: "Open AP captive portal when home Wi‑Fi is down; cookie-finder.local over mDNS.",
      },
      {
        title: "Web control",
        text: "Phone-friendly panel with motor sliders, settings, and connect QR.",
      },
    ],
    tags: ["thermal", "orange-pi", "computer-vision", "rust", "iot"],
    status: "building",
    subdomain: "cookie-finder",
    repoUrl: "https://github.com/dwisnowski/cookie-finder",
    image: "/projects/cookie-finder/thermal.jpg",
  },
  {
    slug: "spa-icy",
    title: "spa-icy",
    tagline: "Pico 2 W pan-tilt laser toy for cats — chase bounds, phone web controls, and MicroPython deploy.",
    description: `spa-icy aims a laser with two sub-micro servos on a Raspberry Pi Pico 2 W. Firmware wanders the dot inside a play area you calibrate from the built-in web page: tap the floor to aim, set left/right/top/bottom edges, then Start to chase.

Optional PCA9685 PWM driver or direct GPIO servos; laser switched via a transistor (never power servos from the Pico 3V3). Makefile-driven deploy from macOS or Windows copies src/ over USB with mpremote; preview mode simulates PWM in the browser. Safety first: never aim at eyes, and end play with a real toy or treat.`,
    highlights: [
      {
        title: "Pico 2 W",
        text: "MicroPython firmware with auto-start chase and LAN-hosted controls.",
      },
      {
        title: "Play bounds",
        text: "Set edges from the current aim; reset and manual PWM sliders with release.",
      },
      {
        title: "Web UI",
        text: "Start, stop, toggle laser, and status on a phone-friendly page at the Pico IP.",
      },
      {
        title: "Deploy story",
        text: "make setup / deploy with venv, UF2 flash, and PORT= overrides for USB serial.",
      },
      {
        title: "Hardware options",
        text: "GPIO or PCA9685 backends documented in docs/wiring.md.",
      },
    ],
    tags: ["raspberry-pi-pico", "micropython", "servos", "iot", "cats"],
    status: "building",
    repoUrl: "https://github.com/dwisnowski/spa-icy",
    image: "/projects/spa-icy/control.jpg",
  },
  {
    slug: "flypaper",
    title: "Flypaper",
    tagline:
      "Flight wall on Cloudflare Workers — spend an AirLabs request only when you press Scan sky, then map or globe the snapshot.",
    description: `Flypaper is a React app on Cloudflare Workers that shows airplanes near you only when you choose to spend an API request. Add a free AirLabs key (or a Worker secret), set observer location via GPS, ZIP, or map pin, then Scan sky. Results land on a Leaflet map or a React Three Fiber globe with estimated flight paths, filters, scan stats, RainViewer radar, and a credit gauge for monthly quota.

Scans and paths persist in localStorage so Map and Globe share one snapshot across reloads. LAN QR access opens the current page on a phone without extra requests.`,
    highlights: [
      {
        title: "On-demand scans",
        text: "Each Scan sky costs one AirLabs pull; refresh uses cache only.",
      },
      {
        title: "Map wall",
        text: "Leaflet view with radius, paths, aircraft list, and client-side filters.",
      },
      {
        title: "WebGL globe",
        text: "Shared store drives a 3D Earth view with paths, particles, and radar overlay.",
      },
      {
        title: "Observer location",
        text: "GPS, postal lookup, or press-and-hold pin; HOME_LAT/LON Worker fallback.",
      },
      {
        title: "Credits & radar",
        text: "Monthly gauge plus optional RainViewer precipitation layers.",
      },
    ],
    tags: ["aviation", "maps", "webgl", "cloudflare-workers", "react"],
    status: "building",
    subdomain: "flypaper",
    repoUrl: "https://github.com/dwisnowski/Flypaper",
    image: "/projects/flypaper/map.jpg",
  },
];

export function projectUrl(project: Project): string | undefined {
  return project.subdomain ? `https://${project.subdomain}.${SITE_DOMAIN}` : undefined;
}

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const allTags: string[] = [...new Set(projects.flatMap((p) => p.tags))].sort();
