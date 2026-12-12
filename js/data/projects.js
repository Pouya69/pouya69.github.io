// ============================================================================
// Pouya Salehi — Data-Oriented 5-Section Project Registry
// Exact 5 sections ordered by 3D prominence & recency:
//   1. 3D Games / Game Jams
//   2. Bethesda Verified Creations
//   3. Virtual Production
//   4. 2D Prototype Projects
//   5. Other
//
// Future video showcases:
//   Simply add `{ title, youtubeId }` (or `{ title, playlistId }`) to any
//   project's `videos` array and the `[ VIDEO SHOWCASE COMING SOON ]` slot
//   automatically upgrades to a live embedded player!
// ============================================================================

export const projectSections = [
  {
    id: '3d-games',
    code: 'SEC-01',
    title: '3D Games / Game Jams',
    subtitle: 'Recent 3D gameplay programming, VR physics & scaling systems, custom AI/EQS plugins, and rapid jam prototypes.',
    layout: 'featured',
  },
  {
    id: 'bethesda-creations',
    code: 'SEC-02',
    title: 'Bethesda Verified Creations',
    subtitle: 'Official Bethesda Game Studios (BGS) Verified Creator — multi-platform Creation Engine systems shipped on PC, Xbox, and PS5.',
    layout: 'creations',
    badge: 'OFFICIAL BGS VERIFIED CREATOR',
  },
  {
    id: 'virtual-production',
    code: 'SEC-03',
    title: 'Virtual Production',
    subtitle: 'SIGGRAPH 2025 live mocap reactivity, hybrid PBR + cel-shaded Unity pipelines, UE5 animated cinema, and MotionBuilder instruction.',
    layout: 'standard',
  },
  {
    id: '2d-prototypes',
    code: 'SEC-04',
    title: '2D Prototype Projects',
    subtitle: 'Compact 2D gameplay and narrative mechanics explorations.',
    layout: 'compact',
  },
  {
    id: 'other',
    code: 'SEC-05',
    title: 'Other',
    subtitle: 'Engine-level C++23 reverse engineering, Script Extender plugins (CommonLibF4 / F4SE), and total-conversion contributions.',
    layout: 'standard',
  },
];

export const projects = [
  // ==========================================================================
  // SECTION 1: 3D GAMES / GAME JAMS
  // ==========================================================================
  {
    id: 'atom-viscera',
    section: '3d-games',
    featured: true,
    title: 'Atom Viscera',
    subtitle: 'VR Puzzle-Adventure Demo · Time Manipulation & 1:1000 Scale Transformation',
    year: '2026',
    role: 'Programmer & Game Designer (2-Person Team · 3 Months)',
    engine: 'Unreal Engine 5 · C++ · VR',
    highlightBadge: 'VR · 1:1000 SCALE + TIMEGUN',
    hoverStart: 12,
    cover: 'media/atom-viscera/cover.png',
    poster: 'media/atom-viscera/02.png',
    gallery: [
      { src: 'media/atom-viscera/cover.png', caption: 'Atom Viscera — Available on itch.io' },
      { src: 'media/atom-viscera/01.png', caption: 'Industrial robot production facility corridor (UE5 VR)' },
      { src: 'media/atom-viscera/02.png', caption: 'Companion robot Courier interacting with physics puzzle cubes' },
      { src: 'media/atom-viscera/03.png', caption: 'Environmental puzzles and physical VR interaction' },
      { src: 'media/atom-viscera/04.png', caption: 'Macro-to-micro factory scale contrast with Courier' },
      { src: 'media/atom-viscera/05.png', caption: 'Facility exploration and TimeGun puzzle room' },
      { src: 'media/atom-viscera/06.png', caption: 'Real-time VR lighting and interactive environment' },
    ],
    videos: [
      { title: 'Official VR Trailer', youtubeId: 'ANdXnS43M8A' },
      { title: 'Community Gameplay Showcase (fornix VR)', youtubeId: '2fbTaHwDmoM' },
    ],
    summary:
      'Escape a massive robot production facility alongside your companion Courier in a 15–20 minute playable VR demo featuring dynamic per-object time scaling, 1:1000 macro-to-micro shrinking, and motion-captured interactive cutscenes.',
    bullets: [
      'Engineered a TimeGun system enabling dynamic time dilation on individual NPCs and physics objects mid-flight.',
      'Built a 1:1000 scale transformation system for both the player and world objects with seamless transitions between macro and micro spaces.',
      'Identified limitations in Unreal Engine’s default scaling and rendering systems and authored custom event-driven workarounds to preserve accurate physics across extreme player scales.',
      'Integrated motion-captured, real-time interactive cutscenes via UE5 Level Sequencer with event-driven Quick-Time Events (QTEs).',
      'Optimized for live VR frame rates and iterated across multiple playtest cycles with player feedback.',
    ],
    underTheHood: {
      challenge:
        'Shrinking a VR player and interactive rigid bodies by 1:1000 breaks standard physics collision tolerances, near-clip planes, and velocity/gravity feel in Unreal Engine 5.',
      solution:
        'Built custom event-driven scale transition workarounds that dynamically recalibrate physics impulses, interaction proxies, and rendering bounds while keeping TimeGun per-actor custom time dilation deterministic.',
    },
    tags: ['Unreal Engine 5', 'C++', 'VR', 'Time Manipulation', '1:1000 Scale', 'Level Sequencer', 'Motion Capture'],
    links: [
      { label: 'Play on itch.io', url: 'https://pouyad.itch.io/atom-viscera', primary: true },
      { label: 'GitHub Repo', url: 'https://github.com/Pouya69/UE5-Heist-VR' },
      { label: 'Official Trailer', url: 'https://youtu.be/ANdXnS43M8A' },
      { label: 'Gameplay Playthrough', url: 'https://youtu.be/2fbTaHwDmoM' },
    ],
  },

  {
    id: 'gravity-granny',
    section: '3d-games',
    featured: true,
    title: 'Gravity Granny',
    subtitle: '6-Axis Dynamic Gravity, Time Freeze & 3D Surface AI NavMesh Prototype',
    year: '2025',
    role: 'Lead Gameplay Programmer & Project Manager (10-Day Game Jam)',
    engine: 'Unity · C#',
    highlightBadge: '6-AXIS GRAVITY · 3D AI NAVMESH',
    hoverStart: 10,
    cover: 'media/gravity-granny/02.png',
    poster: 'media/gravity-granny/02.png',
    gallery: [
      { src: 'media/gravity-granny/02.png', caption: 'Dynamic gravity wall/ceiling combat — enemies pathfinding upside-down' },
      { src: 'media/gravity-granny/01.png', caption: 'Third-person AK-47 controller, time & black-hole grenade HUD' },
      { src: 'media/gravity-granny/cover.png', caption: 'Gravity Granny — GameDev.tv Game Jam 2025 key art' },
    ],
    videos: [
      { title: 'Technical Mechanics Showcase', youtubeId: 'qsiVJ9NIKos' },
    ],
    summary:
      'Stepped up as sole programmer and project manager after partial team dropout to ship a feature-dense 3D action-puzzle prototype in 10 days—bending 6-axis gravity, freezing bullets mid-air, and navigating AI across walls and ceilings.',
    bullets: [
      'Engineered an object-specific custom gravity and physics system supporting 6 dynamic gravity directions (left, right, forward, backward, up, down) and smooth player wall/ceiling walking.',
      'Built an advanced Quaternion-based third-person camera with local-space orientation so aiming and movement stay intuitive regardless of active gravity direction.',
      'Created a "Gravity Grenade" simulating localized black-hole attraction plus a Time Dilation Grenade suspending bullets, projectiles, and enemies mid-air.',
      'Bypassed Unity’s standard horizontal NavMesh limitation with custom 3D surface AI navigation and Quaternion animation alignment across floors, walls, and ceilings.',
      'Designed a behavior-tree bossfight against "Time" featuring environmental manipulation, gravity-switching phases, and timed puzzle mechanics (Level 3).',
    ],
    underTheHood: {
      challenge:
        "Unity's built-in CharacterController, third-person cameras, and NavMesh all assume a fixed world-up vector (0, 1, 0), causing gimbal lock and broken AI traversal on vertical walls and inverted ceilings.",
      solution:
        'Replaced world-up assumptions with per-entity gravity vectors and Quaternion local-basis camera/character alignment, paired with custom multi-surface NavMesh traversal logic and behavior-tree combat phases.',
    },
    tags: ['Unity', 'C#', 'Custom Physics', 'Quaternions', '3D Surface NavMesh', 'Behavior Trees', 'Time Freeze'],
    links: [
      { label: 'itch.io Page', url: 'https://pouyad.itch.io/gravity-granny', primary: true },
      { label: 'GitHub Repo', url: 'https://github.com/Pouya69/GDTV-GameJam2025' },
      { label: 'Technical Showcase', url: 'https://youtu.be/qsiVJ9NIKos' },
    ],
  },

  {
    id: 'sbox-eqs-prototypes',
    section: '3d-games',
    featured: true,
    title: 'S&Q (EQS Plugin) & s&box C# Prototypes',
    subtitle: 'Custom UE5-Style Multithreaded Environment Query System, Behavior Trees & FPS Mechanics',
    year: '2026',
    role: 'Solo Gameplay & AI Systems Programmer',
    engine: 's&box (Source 2) · C#',
    highlightBadge: 'CUSTOM EQS AI PLUGIN · C#',
    hoverStart: 6,
    cover: 'media/sbox/eqs-plugin.jpg',
    poster: 'media/sbox/eqs-plugin.jpg',
    gallery: [
      { src: 'media/sbox/eqs-plugin.jpg', caption: 'S&Q — Custom Environment Query System 3D debug sphere scoring & Behavior Trees' },
      { src: 'media/sbox/prototype-01.jpg', caption: 'Custom AI Sight Perception System & FPS prototyping inside s&box editor' },
      { src: 'media/sbox/prototype-02.jpg', caption: 'Jump Pad physics & locomotion testing ground in C#' },
    ],
    videos: [
      { title: 'S&Q — Environment Query System & Behavior Trees Plugin', youtubeId: 'h4ehBP2v9rs' },
      { title: 'AI Sight System (WIP)', youtubeId: 'RdnM5Iv5r4U' },
      { title: 'Jump Pad Locomotion Prototype', youtubeId: 'ZF3YnfqKYkM' },
    ],
    summary:
      'Solo C# gameplay testing ground built from scratch in Facepunch’s s&box (Source 2) engine—culminating in S&Q, a custom multithreaded Environment Query System (inspired by Unreal Engine 5’s EQS) and Behavior Tree framework for tactical NPC combat.',
    bullets: [
      'Architected S&Q from scratch in C# to bring Unreal-style spatial AI queries to s&box, enabling NPCs to dynamically evaluate cover, flanking angles, and combat positioning.',
      'Time-sliced query execution across multiple frames and offloaded scoring/filtering with multithreading to eliminate frame spikes.',
      'Implemented circular/donut and box spatial point generators, multi-actor Distance & Dot-product scoring, reversible conditions, and collision/dot/line-of-sight filters with 3D debug sphere visualization.',
      'Built custom Patrol and Hostile Combat Behavior Trees, an AI Sight Perception system, weapon/interaction mechanics, and physics Jump Pads from scratch.',
    ],
    underTheHood: {
      challenge:
        's&box lacked a native Unreal-style Environment Query System (EQS), and naive per-frame raycast/dot spatial queries across dozens of candidate points quickly bottleneck main-thread FPS.',
      solution:
        'Designed a modular generator → filter → weighted-scorer pipeline supporting reversible conditions and multi-target evaluation, time-sliced across frames and multithreaded with real-time 3D debug sphere inspection.',
    },
    tags: ['s&box (Source 2)', 'C#', 'Environment Query System (EQS)', 'Multithreading', 'Behavior Trees', 'AI Perception'],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Pouya69/SBox_Extraction', primary: true },
      { label: 'S&Q EQS Video', url: 'https://youtu.be/h4ehBP2v9rs' },
      { label: 'AI Sight Video', url: 'https://youtu.be/RdnM5Iv5r4U' },
      { label: 'Jump Pad Video', url: 'https://youtu.be/ZF3YnfqKYkM' },
    ],
  },

  {
    id: 'echoes-of-me',
    section: '3d-games',
    featured: false,
    title: 'Echoes of Me',
    subtitle: 'Embodied XR Narrative Experience · Signals Creative Tech Expo 2025',
    year: '2025 — 2026',
    role: 'XR VFX / Environment Artist & Experience Designer (iSpace Lab · 3-Person Team)',
    engine: 'Unity XR · Quest 3 · C#',
    highlightBadge: 'SIGNALS 2025 MAIN & BETA LOUNGE',
    cover: 'media/echoes-of-me/01-particle-avatars.jpg',
    gallery: [
      { src: 'media/echoes-of-me/01-particle-avatars.jpg', caption: 'Real-time voice-reactive purple & orange particle body avatars in Unity XR' },
      { src: 'media/echoes-of-me/02-signals-exhibition.jpg', caption: 'Embodied perspective-taking & interactive crystal trigger (Signals 2025)' },
    ],
    videos: [], // Displays [ VIDEO SHOWCASE COMING SOON ]
    summary:
      'An intimate Quest 3 XR journey developed with SFU’s iSpace Lab and BC Children’s Hospital researchers, inviting participants into embodied dialogue with themselves through real-time voice-reactive particle avatars and perspective swapping.',
    bullets: [
      'Featured in both the Main Exhibition and Beta Lounge at Signals Creative Tech Expo 2025 (DigiBC Studio, Vancouver).',
      'Built real-time audio-reactive VFX systems: glowing particle bodies and environmental feedback visuals directly driven by user voice input.',
      'Programmed interactive VR/XR mechanics including perspective body swapping, conversational voice triggers, gravity-based interactions, and a custom QTE-based narrative timeline.',
      'Crafted the virtual landscapes supporting emotional tone and integrated QA playtest feedback from 100+ expo visitors and artists.',
    ],
    underTheHood: {
      challenge:
        'Non-technical expo visitors needed intuitive, zero-friction onboarding into an abstract embodied VR experience where voice cadence and perspective shifts feel immediate on standalone Quest 3 hardware.',
      solution:
        'Engineered mobile-XR optimized voice-amplitude particle shaders, clear visual-audio onboarding cues, and a custom QTE event timeline refined over 100+ live user QA sessions.',
    },
    tags: ['Unity XR', 'Meta Quest 3', 'C#', 'Audio-Reactive VFX', 'Body Swapping', 'Signals 2025'],
    links: [
      { label: 'Signals 2025 Exhibition', url: 'https://signals.digibc.org/digibc_projects/echoes-of-me/', primary: true },
    ],
  },

  {
    id: 'captain-bushfire',
    section: '3d-games',
    featured: false,
    title: 'Captain Bushfire',
    subtitle: '3D Action-Adventure Rescue Game · GameDev.tv Game Jam 2024',
    year: '2024',
    role: 'Project Manager, Gameplay Programmer & Game Designer (6-Person Team · 1 Week)',
    engine: 'Unreal Engine 5 · C++ / Blueprints',
    highlightBadge: 'UE5 1-WEEK JAM',
    cover: 'media/captain-bushfire/cover.png',
    gallery: [
      { src: 'media/captain-bushfire/cover.png', caption: 'Captain Bushfire — Werekoala firefighting rescue action in UE5' },
      { src: 'media/captain-bushfire/02.png', caption: 'Wildfire forest rescue gameplay & HUD' },
      { src: 'media/captain-bushfire/03.png', caption: 'Tree climbing and koala extraction mechanics' },
      { src: 'media/captain-bushfire/04.png', caption: 'Water-blaster fire suppression gameplay' },
      { src: 'media/captain-bushfire/05.png', caption: 'Custom handcrafted forest assets and lighting' },
      { src: 'media/captain-bushfire/06.png', caption: 'Level traversal and hazards' },
    ],
    videos: [
      { title: 'Gameplay & Development Breakdown', youtubeId: 'dDTsjITgD_o' },
    ],
    summary:
      'Play as a werekoala battling raging Australian wildfires to climb trees, douse flames, and extract sleeping baby koalas—shipped in 1 week with a 6-person multidisciplinary team.',
    bullets: [
      'Led project management and core gameplay engineering using Unreal Engine 5 C++ and Blueprints under a tight 1-week jam deadline.',
      'Programmed player traversal (running, jumping, tree climbing, item pickup/consumption, water-blaster combat), AI behaviors, animation states, and HUD/UI.',
      'Shipped Major Update 1.2 dramatically boosting frame rate by profiling and stripping ineffective graphical passes.',
    ],
    underTheHood: {
      challenge:
        'Delivering a complete 3D Unreal Engine 5 action-rescue loop with climbing, fire hazards, AI, and handcrafted art across 6 teammates in 7 days without blowing performance budgets.',
      solution:
        'Scoped modular Blueprint/C++ gameplay components for rapid parallel iteration and profiled rendering bottlenecks to ship a smooth v1.2 performance update.',
    },
    tags: ['Unreal Engine 5', 'C++', 'Blueprints', 'Project Management', 'AI', 'Game Jam'],
    links: [
      { label: 'Play on itch.io', url: 'https://pouyad.itch.io/captain-bushfire', primary: true },
      { label: 'GitHub Repo', url: 'https://github.com/Pouya69/GameDev-GameJam2024' },
      { label: 'Gameplay Breakdown', url: 'https://www.youtube.com/watch?v=dDTsjITgD_o' },
    ],
  },

  // ==========================================================================
  // SECTION 2: BETHESDA VERIFIED CREATIONS (Official BGS Verified Creator)
  // ==========================================================================
  {
    id: 'outpost-raids',
    section: 'bethesda-creations',
    featured: true,
    isHeroCreation: true,
    title: 'Outpost Raids',
    subtitle: 'Starfield Verified Creation · Multi-Stage Pirate Raids & Cross-System Recovery',
    year: '2026',
    role: 'Official BGS Verified Creator · Solo Gameplay Programmer & Systems Designer',
    engine: 'Creation Engine 2 (Starfield) · PC / Xbox / PS5',
    highlightBadge: '25K+ PLAYS · STAR WARS GENESIS',
    hoverStart: 8,
    cover: 'media/creations/outpost-raids/cover.webp',
    poster: 'media/creations/outpost-raids/01.jpg',
    promoImage: 'media/creations/outpost-raids/verified-creator-promo.jpg',
    gallery: [
      { src: 'media/creations/outpost-raids/01.jpg', caption: 'Raiders storming down a landing ship boarding ramp' },
      { src: 'media/creations/outpost-raids/02.jpg', caption: 'Active desert outpost assault and explosive firefight' },
      { src: 'media/creations/outpost-raids/03.jpg', caption: 'Stage 1 & 6: Orbital space dogfight intercepting raiding ships' },
      { src: 'media/creations/outpost-raids/04.jpg', caption: 'Nighttime forest raid squad closing in' },
      { src: 'media/creations/outpost-raids/05.jpg', caption: 'Night outpost defense under heavy fire' },
      { src: 'media/creations/outpost-raids/06.jpg', caption: 'Pirate faction squad advancing on player infrastructure' },
      { src: 'media/creations/outpost-raids/07.jpg', caption: 'Wide tactical overview of an active multi-squad raid' },
      { src: 'media/creations/outpost-raids/08.jpg', caption: 'Stealth nocturnal approach in dense terrain' },
      { src: 'media/creations/outpost-raids/09.png', caption: 'Native Mission Log tracking timed raid phases (In Orbit → Landing → Attacking)' },
      { src: 'media/creations/outpost-raids/10.png', caption: 'Dynamic HUD alerts as raiders escalate between live stages' },
      { src: 'media/creations/outpost-raids/11.jpg', caption: 'Native Starfield Gameplay Options menu integration (Min Days, Raiding Chance)' },
      { src: 'media/creations/outpost-raids/verified-creator-promo.jpg', caption: 'Official BGS Verified Creator | Starfield — Out Now on All Platforms (PC / Xbox / PS5)' },
      { src: 'media/creations/outpost-raids/cover.webp', caption: 'Outpost Raids — Official Creation Cover Banner' },
    ],
    videos: [
      { title: 'Official Starfield Creation Trailer', youtubeId: '9eycizDbEug' },
      { title: 'Star Wars Genesis — Outpost Raids Showcase (DeityVengy)', youtubeId: 'FDslZmd01lk' },
      { title: 'Star Wars Genesis — Imperial Raids Space + Ground Showcase', youtubeId: 'DWNCHYE4VGg' },
    ],
    summary:
      'Over 25,000+ plays across PC, Xbox, and PS5—and officially featured in the popular Star Wars Genesis total conversion modpack. Outpost Raids transforms Starfield outposts with live, timer-driven 7-stage enemy raids that unfold dynamically across space and planets even while you are away.',
    bullets: [
      'Shipped across PC, Xbox, and PS5 as an official Bethesda Game Studios Verified Creation, amassing 25K+ plays and earning a featured integration in Star Wars Genesis.',
      'Engineered a 7-stage live state machine: (1) Orbiting outpost planet → (2) Landing → (3) Attacking → (4) Looting → (5) Taking off → (6) Grav-jumping out of system → (7) Returning to raiders’ home planet.',
      'Supports full off-site raid progression: players can watch raids unfold from afar, intercept raiders in orbit or on foot, or track stolen loot back to the raiders’ home system if defense fails.',
      'Integrated natively into Starfield’s Mission Log, HUD notifications, and Gameplay Options menu (configurable minimum days between raids, raid chance, and balance controls).',
    ],
    underTheHood: {
      challenge:
        'Starfield separates space orbit cells, planetary landing zones, and unloaded star systems—making persistent off-site raids that players can seamlessly intercept at any phase technically non-trivial across PC & consoles without script bloat.',
      solution:
        'Architected a deterministic timer-driven 7-stage quest & encounter state machine linking orbital ship encounters, dynamic landing/looting AI, and persistent stolen-cargo recovery objectives at the raiding faction’s home base—all 100% console-compatible.',
    },
    tags: ['BGS Verified Creator', 'Starfield', 'Creation Engine 2', '25K+ Plays', 'Star Wars Genesis', 'PC / Xbox / PS5'],
    links: [
      { label: 'Bethesda Creations', url: 'https://creations.bethesda.net/en/starfield/details/a58a74fc-3121-4722-a9fd-7d7f0024e647/Outpost_Raids', primary: true },
      { label: 'Nexus Mods #18058', url: 'https://www.nexusmods.com/starfield/mods/18058' },
      { label: 'Official Trailer', url: 'https://youtu.be/9eycizDbEug' },
      { label: 'SW Genesis Showcase', url: 'https://youtu.be/FDslZmd01lk' },
    ],
  },

  {
    id: 'keyring-holo-tab',
    section: 'bethesda-creations',
    featured: true,
    title: 'Notes and HOLO Tab and Keyring',
    subtitle: 'Fallout 4 Verified Creation · Standalone Pip-Boy UI & Keyring Overhaul',
    year: '2026',
    role: 'Official BGS Verified Creator · UI & Systems Programmer',
    engine: 'Creation Engine (Fallout 4)',
    highlightBadge: 'BGS VERIFIED CREATION · UI UX',
    cover: 'media/creations/keyring-holo/02.jpg',
    gallery: [
      { src: 'media/creations/keyring-holo/01.jpg', caption: 'Dedicated NOTES & HOLO Pip-Boy inventory tabs inspired by Fallout 76' },
      { src: 'media/creations/keyring-holo/02.jpg', caption: 'Expandable Keyring (15) bundling all keys cleanly out of the MISC tab' },
    ],
    videos: [], // Displays [ VIDEO SHOWCASE COMING SOON ]
    summary:
      'Eliminates Fallout 4’s notoriously cluttered Pip-Boy MISC tab by adding dedicated NOTES and HOLO tabs (inspired by Fallout 76) alongside a collapsible Keyring—engineered completely standalone with zero external dependencies.',
    bullets: [
      'Adds separate, native-feeling NOTES (notes & books) and HOLO (holotapes) inventory tabs directly to the Pip-Boy.',
      'Introduces a specialized expandable/collapsible Keyring container that groups all collected keys into one clean entry.',
      'Built completely standalone—requires no external dependencies (such as PipboyTabs), while remaining compatible both with and without PBT on existing save files.',
    ],
    underTheHood: {
      challenge:
        'Historically, adding new Fallout 4 Pip-Boy tabs required heavy third-party UI frameworks or broke existing saves and console compatibility.',
      solution:
        'Engineered a lightweight, dependency-free Pip-Boy inventory partitioning and collapsible Keyring architecture that preserves save-file safety and works seamlessly with or without PipboyTabs.',
    },
    tags: ['BGS Verified Creator', 'Fallout 4', 'Creation Engine', 'Pip-Boy UI / UX', 'Zero Dependencies'],
    links: [
      { label: 'Bethesda Creations', url: 'https://creations.bethesda.net/en/fallout4/details/24a1b579-e928-4504-be55-d174bc989514/Notes_and_HOLO_Tab_and_Keyring', primary: true },
      { label: 'Nexus Mods #109284', url: 'https://www.nexusmods.com/fallout4/mods/109284' },
    ],
  },

  // ==========================================================================
  // SECTION 3: VIRTUAL PRODUCTION
  // ==========================================================================
  {
    id: 'forest-wild-xr',
    section: 'virtual-production',
    featured: true,
    title: 'Forest Wild XR — SIGGRAPH 2025',
    subtitle: 'Live Motion-Captured Environmental Reactivity, Niagara VFX & Virtual Cameras',
    year: '2025',
    role: 'Senior Technical Artist (VFX & Interaction) · PCCA',
    engine: 'Unreal Engine 5 · C++ · Niagara · Live Link · Peel VCam',
    highlightBadge: 'SIGGRAPH 2025 OWN BOOTH',
    hoverStart: 3,
    cover: 'media/forest-wild-xr/06.jpg',
    poster: 'media/forest-wild-xr/06.jpg',
    gallery: [
      { src: 'media/forest-wild-xr/06.jpg', caption: 'Custom stylized Niagara fireball tearing through the reactive UE5 forest' },
      { src: 'media/forest-wild-xr/03.jpg', caption: 'Live PiP sync: real mocap dancers driving 3 UE5 avatars & wildfire VFX in real time' },
      { src: 'media/forest-wild-xr/01.jpg', caption: 'Forest Wild XR live demo stream — narrative fireball story beat' },
      { src: 'media/forest-wild-xr/02.jpg', caption: 'Dynamic environmental chaos and foliage reactivity' },
      { src: 'media/forest-wild-xr/04.jpg', caption: 'UE5 Editor: Live Link (ARKit), Peel VCam Tool, Take Recorder & NS_Fireball_02' },
      { src: 'media/forest-wild-xr/05.jpg', caption: 'Niagara Editor breakdown: NS_Fireball_02 exposed user parameters & ribbon emitters' },
    ],
    videos: [
      { title: 'Fireball VFX Showcase — SIGGRAPH 2025', youtubeId: 'aVqi1l5TmSA' },
    ],
    summary:
      'Exhibited at our own SIGGRAPH 2025 Work-in-Play booth in Vancouver. Live motion-captured dancers dynamically altered an Unreal Engine 5 forest—triggering weather shifts, reacting trees, custom narrative fireball VFX, and live QTE cinematics.',
    bullets: [
      'Designed and implemented live mocap-to-environment interactivity in UE5 so performers’ movements dynamically drove weather, trees, and wildfire chaos in real time.',
      'Built custom Niagara fireball VFX (`NS_Fireball_02`) with exposed velocity/scale parameters triggering key environmental narrative beats.',
      'Developed an event-driven Level Sequencer Quick-Time Event (QTE) system pausing and resuming live cinematic sequences in response to performers.',
      'Engineered a runtime Virtual Camera (Peel VCam / Take Recorder) pipeline for live event-driven camera control while recording, shipping the initial prototype in 2 weeks.',
    ],
    underTheHood: {
      challenge:
        'Synchronizing live multi-performer motion capture streams, reactive Niagara VFX, and cinematic camera cuts on a live SIGGRAPH exhibition floor without desyncing narrative pacing.',
      solution:
        'Combined UE5 Live Link streaming with event-driven Level Sequencer QTE pause/resume gates and exposed Niagara user parameters driven directly from performer motion cues and Peel VCam triggers.',
    },
    tags: ['SIGGRAPH 2025', 'Unreal Engine 5', 'Niagara VFX', 'Live Mocap', 'Virtual Cameras', 'Level Sequencer QTE'],
    links: [
      { label: 'Fireball VFX Showcase', url: 'https://www.youtube.com/watch?v=aVqi1l5TmSA', primary: true },
    ],
  },

  {
    id: 'cappuverse-gen2',
    section: 'virtual-production',
    featured: true,
    title: '【THE BUREAU】Cappuverse Gen 2 VTubers',
    subtitle: 'Hybrid PBR + Cel-Shaded Post-Processing, Lighting, FX & Unity Timeline Trailer',
    year: '2025 — 2026',
    role: 'Technical Artist & Developer · Studio SIAT (SFU)',
    engine: 'Unity · C# · Custom Shaders · Timeline',
    highlightBadge: 'PBR + CEL-SHADED PIPELINE',
    hoverStart: 15,
    cover: 'media/cappuverse/02.jpg',
    poster: 'media/cappuverse/01.jpg',
    gallery: [
      { src: 'media/cappuverse/01.jpg', caption: 'Noir Venetian blind lighting — selective crimson hair/eyes against high-contrast B&W' },
      { src: 'media/cappuverse/02.jpg', caption: 'Iconic Moonshot — Wren Akane & AP0110 custom B&W + Color shader pass' },
      { src: 'media/cappuverse/03.jpg', caption: 'Fracturing monolith destruction FX & stark shadow compositing' },
      { src: 'media/cappuverse/04.jpg', caption: 'AP0110 (Apollo) stylized cel-shaded lighting and halo emission' },
      { src: 'media/cappuverse/05.jpg', caption: 'Volumetric overhead spotlight & silhouette rim lighting on Wren' },
      { src: 'media/cappuverse/06.jpg', caption: 'M.O.E. tactical corridor — high-contrast crimson post-processing pass' },
      { src: 'media/cappuverse/07.jpg', caption: 'Overhead dossier scene — custom selective red-channel isolation' },
      { src: 'media/cappuverse/08.jpg', caption: 'Final moonshot render pass' },
    ],
    videos: [
      { title: 'Official Cappuverse Gen 2 Animated Trailer', youtubeId: '__yXzsxScUM' },
    ],
    summary:
      'Co-developed the stylized debut animated trailer for SFU’s 2nd generation of official university VTubers (Wren Akane & AP0110) at Studio SIAT—pioneering a custom hybrid PBR + Cel-Shaded B&W/Crimson pipeline inside Unity.',
    bullets: [
      'Pushed Unity post-processing and character lighting by crafting a custom hybrid PBR + Cel-Shaded workflow supporting selective crimson/color accents inside stark noir monochrome scenes.',
      'Built asset-connection pipelines linking models, textures, materials, shaders, and destruction FX directly into Unity’s Timeline.',
      'Sequenced imported and hand-authored camera choreography closely with directors and wrote custom C# Timeline code events for physics movements and slow-motion beats.',
    ],
    underTheHood: {
      challenge:
        'Blending realistic PBR surface response (metallic reflections, volumetric light falloff) with graphic-novel cel-shading and selective red-channel color isolation in real-time Unity renders.',
      solution:
        'Authored custom post-processing and material workflows decoupling selective color masks from B&W luminance steps, paired with C# Timeline signal receivers controlling physics impulses and time dilation.',
    },
    tags: ['Unity', 'C#', 'Custom Shaders', 'Post-Processing', 'Hybrid PBR + Cel-Shade', 'Unity Timeline', 'FX'],
    links: [
      { label: 'Watch Official Trailer', url: 'https://youtu.be/__yXzsxScUM', primary: true },
    ],
  },

  {
    id: 'autoviscera',
    section: 'virtual-production',
    featured: false,
    title: 'Autoviscera — Short Animated Film',
    subtitle: 'Real-Time UE5 Animated Short · Technical Direction, Control Rig & FX',
    year: '2025',
    role: 'Technical Director, FX & Animator (IAT 343 · SFU)',
    engine: 'Unreal Engine 5 · Sequencer · Control Rig',
    highlightBadge: 'REAL-TIME UE5 SHORT FILM',
    cover: 'media/autoviscera/01-golden-tunnel.jpg',
    gallery: [
      { src: 'media/autoviscera/01-golden-tunnel.jpg', caption: 'Surreal golden floating-debris tunnel lit in real-time UE5' },
      { src: 'media/autoviscera/02-robot-closeup.jpg', caption: 'Original weathered boxy robot protagonist in UE5 viewport' },
      { src: 'media/autoviscera/03-ue5-sequencer-rig.jpg', caption: 'UE5 Animation Mode: Control Rig (`CR_MainCharacter`), CineCameras & Sequencer timeline' },
    ],
    videos: [
      { title: 'Autoviscera — Short Animated Film (HD)', youtubeId: 'bsdJdCul85c' },
    ],
    summary:
      'A dark, surreal sci-fi animated short film powered completely by Unreal Engine 5 with 100% original team assets—handling full technical pipeline setup, Control Rig integration, real-time FX, lighting, and character animation.',
    bullets: [
      'Set up the complete Unreal Engine 5 production pipeline for the team, integrating original character rigs, CineCamera rigs, and Level Sequencer shot workflows.',
      'Authored real-time atmospheric lighting, floating debris-tunnel FX, monochrome energy sequences, and character animation.',
    ],
    underTheHood: {
      challenge:
        'Empowering an art-focused student team to animate and render a moody, high-contrast film entirely in real-time UE5 without traditional offline render farm bottlenecks.',
      solution:
        'Configured reusable Control Rigs (`CR_MainCharacter`), modular CineCamera tracks, and real-time lighting/FX master sequences so directors could iterate shot framing live in the viewport.',
    },
    tags: ['Unreal Engine 5', 'Technical Direction', 'Control Rig', 'Level Sequencer', 'Real-Time FX'],
    links: [
      { label: 'Watch Film (HD)', url: 'https://www.youtube.com/watch?v=bsdJdCul85c', primary: true },
    ],
  },

  {
    id: 'sfu-mocap-teaching',
    section: 'virtual-production',
    featured: false,
    title: 'SFU Motion Capture Direction & Curriculum',
    subtitle: 'Mocap Stage Direction, MotionBuilder 2026 Cleanup Pipeline & Teaching',
    year: '2024 — 2025',
    role: 'Mocap Director, Data Specialist & Freelance Instructor · SFU',
    engine: 'Autodesk MotionBuilder · Unity · Unreal Engine',
    highlightBadge: 'SFU OFFICIAL TUTORIAL PLAYLIST',
    cover: 'media/mocap/cover.jpg',
    gallery: [
      { src: 'media/mocap/cover.jpg', caption: 'Live optical motion capture stage session driving real-time engine projection' },
    ],
    videos: [
      { title: 'Mocap Cleanup Tutorial Playlist (MotionBuilder 2026)', playlistId: 'PLgimUgnpcj-Cxf5se8zLarZD5OcmYOTTq' },
    ],
    summary:
      'Directed student motion capture shoots at Simon Fraser University, streamlined MotionBuilder data-cleanup workflows, co-taught a Mocap & Animation Systems course, and created the official MotionBuilder 2026 cleanup tutorial playlist used by SFU.',
    bullets: [
      'Directed student teams on live mocap stages—coordinating shot lists, actor calibration, capture execution, and multi-engine retargeting.',
      'Optimized SFU’s MotionBuilder cleanup pipeline to catch common marker-swap, foot-sliding, and joint-flip artifacts faster with higher animation accuracy.',
      'Co-taught a hands-on motion capture cleanup & Unity/3D pipeline workshop and authored SFU’s updated video tutorial playlist.',
    ],
    underTheHood: {
      challenge:
        'Raw optical motion capture data routinely suffers from occlusions, marker swaps, and skeleton solving artifacts that stall student game and animation productions.',
      solution:
        'Standardized a repeatable MotionBuilder 2026 cleanup, filtering, and Unity/UE retargeting workflow documented step-by-step in SFU’s instructional playlist.',
    },
    tags: ['Autodesk MotionBuilder', 'Mocap Direction', 'Animation Pipelines', 'Teaching', 'Unity / UE5'],
    links: [
      { label: 'SFU MotionBuilder Playlist', url: 'https://www.youtube.com/playlist?list=PLgimUgnpcj-Cxf5se8zLarZD5OcmYOTTq', primary: true },
    ],
  },

  // ==========================================================================
  // SECTION 4: 2D PROTOTYPE PROJECTS (Compact Section Below 3D Work)
  // ==========================================================================
  {
    id: 'delta-2d',
    section: '2d-prototypes',
    featured: false,
    title: 'Delta',
    subtitle: '2D Top-Down Narrative Action Prototype in JavaScript / p5.js',
    year: '2024',
    role: 'Solo Game Designer & Programmer',
    engine: 'JavaScript · p5.js',
    highlightBadge: '2D NARRATIVE PROTOTYPE',
    cover: 'media/delta/cover.png',
    gallery: [
      { src: 'media/delta/cover.png', caption: 'Delta — Custom 2D pixel cover & top-down prototype' },
    ],
    videos: [
      { title: 'Delta Gameplay with Commentary', youtubeId: '4KOJwvo3X3o' },
    ],
    summary:
      'Solo-built 2D top-down narrative action game in p5.js featuring an original storyline, weapon switching, dynamic flashlight visibility, interactive NPC dialogues, in-game map, and custom HUD.',
    bullets: [
      'Wrote the complete narrative and programmed character movement, sprinting, weapon switching, shooting, flashlight toggling, dialogues, and interactive world map.',
      'Built custom UI, audio hooks, and browser-playable controls from scratch without a heavy game engine.',
    ],
    underTheHood: {
      challenge:
        'Building responsive top-down combat, directional lighting/flashlight atmosphere, and branching NPC dialogue cleanly inside a lightweight browser canvas.',
      solution:
        'Implemented a modular state-driven p5.js game loop separating weapon/combat logic, spatial interaction triggers, and UI overlays.',
    },
    tags: ['JavaScript', 'p5.js', '2D Prototype', 'Narrative Design', 'Solo Dev'],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Pouya69/Delta', primary: true },
      { label: 'Gameplay Video', url: 'https://www.youtube.com/watch?v=4KOJwvo3X3o' },
    ],
  },

  // ==========================================================================
  // SECTION 5: OTHER (Engine-Level C++23 Modding & Total Conversions)
  // ==========================================================================
  {
    id: 'fallout-condition-system',
    section: 'other',
    featured: true,
    title: 'Fallout 76 - NV Mechanics (Condition System)',
    subtitle: 'Engine-Level C++23 F4SE Plugin · Featured in SnailOXD’s Top July 2026 Mods',
    year: '2026',
    role: 'Engine & Gameplay Programmer (C++23 / CommonLibF4)',
    engine: 'Creation Engine · C++23 · F4SE · CommonLibF4 · XMake',
    highlightBadge: 'TOP JULY 2026 MOD (SNAILOXD)',
    hoverStart: 12,
    cover: 'media/fallout-cnd/03.jpg',
    poster: 'media/fallout-cnd/02.jpg',
    gallery: [
      { src: 'media/fallout-cnd/01.jpg', caption: 'Native Pip-Boy Apparel UI displaying custom CND (Condition) durability bar' },
      { src: 'media/fallout-cnd/02.jpg', caption: 'Live FPS gameplay HUD with real-time weapon CND bar below ammo readout' },
      { src: 'media/fallout-cnd/03.jpg', caption: 'Weapon Workbench: CND meter + Scrap All Junk, Workbench Repair & Repair Kit prompts' },
      { src: 'media/fallout-cnd/04.jpg', caption: 'Native workbench repair confirmation dialog using scrap materials' },
      { src: 'media/fallout-cnd/05.jpg', caption: 'Detailed native missing-component material breakdown popup' },
    ],
    videos: [
      { title: 'Condition System, Workbench Repair & Scrap All Junk Showcase', youtubeId: 'u5XJ0EKtA9I' },
      { title: 'Featured in SnailOXD — Best Fallout 4 Mods of July 2026', youtubeId: 'OFGLdt9QIEw' },
    ],
    summary:
      'A native C++23 Fallout 4 Script Extender (F4SE) plugin using CommonLibF4 that reverse-engineers and injects classic Fallout 76 / New Vegas durability, workbench repair, repair kits, and bulk junk scrapping directly into Fallout 4’s native UI and runtime.',
    bullets: [
      'Featured by Fallout YouTuber SnailOXD in "Best Fallout 4 Mods of July 2026".',
      'Engineered native C++23 hooks via CommonLibF4 to track weapon and armor condition (CND), scale degradation during gameplay, and render live CND bars directly inside the Pip-Boy, HUD, and Workbenches.',
      'Implemented native Workbench Repair, Repair Kit Repair, component requirement checking, and one-button "Scrap All Junk" directly within Fallout 4’s crafting menus.',
    ],
    underTheHood: {
      challenge:
        'Fallout 4 completely stripped weapon/armor durability mechanics and native workbench repair hooks from its runtime and Scaleform UI compared to Fallout 3, New Vegas, and Fallout 76.',
      solution:
        'Reverse-engineered internal Creation Engine item extra-data structures and Scaleform menu invocations using C++23, CommonLibF4, and XMake to inject seamless native CND tracking and repair menus with zero Papyrus lag.',
    },
    tags: ['C++23', 'CommonLibF4', 'F4SE', 'Reverse Engineering', 'Creation Engine', 'Scaleform UI', 'XMake'],
    links: [
      { label: 'Nexus Mods #107110', url: 'https://www.nexusmods.com/fallout4/mods/107110', primary: true },
      { label: 'GitHub Repo', url: 'https://github.com/Pouya69/F76_Overhaul_Fallout4' },
      { label: 'Condition Showcase', url: 'https://www.youtube.com/watch?v=u5XJ0EKtA9I' },
      { label: 'SnailOXD Top July 2026', url: 'https://youtu.be/OFGLdt9QIEw' },
    ],
  },

  {
    id: 'fallout-total-conversions',
    section: 'other',
    featured: false,
    title: 'Capital Wasteland, Project Arroyo & Fallout Cascadia',
    subtitle: 'Native C++23 F4SE Engine Plugins & 3D Environment Props for Flagship Remakes',
    year: '2026',
    role: 'Engine Programmer (F4SE C++23), Technical Artist & 3D Prop Artist',
    engine: 'Creation Engine · C++23 · CommonLibF4 · XMake · Blender',
    highlightBadge: 'ENGINE-LEVEL C++23 · 3D PROPS',
    cover: 'media/capital-wasteland/01-broken-bench.jpg',
    gallery: [
      { src: 'media/capital-wasteland/01-broken-bench.jpg', caption: 'Capital Wasteland — Custom 3D environment prop work (damaged bench & debris)' },
      { src: 'media/capital-wasteland/02-rubble-pile.jpg', caption: 'Capital Wasteland — Interior metro rubble & architectural decay props' },
    ],
    videos: [], // Displays [ VIDEO SHOWCASE COMING SOON ]
    summary:
      'Contributing low-level C++23 Script Extender (F4SE) engine plugins, technical art, and 3D environment props to major community remakes reimagining Fallout 3 (Capital Wasteland / The Pitt), Fallout 2 (Project Arroyo), and Fallout Cascadia inside Fallout 4’s Creation Engine.',
    bullets: [
      'Authored and maintained native C++23 CommonLibF4 / XMake F4SE plugin foundations (`F4CW-SE`, `F4PA-SE`, and `CAS-Engine-Level-V2`) targeting modern Fallout 4 runtimes (1.11.240).',
      'Collaborated with total-conversion teams implementing engine-level gameplay hooks and reverse-engineered features impossible in standard scripting.',
      'Created game-ready 3D environmental props (damaged metro benches, rubble piles) and technical art assets for Capital Wasteland.',
    ],
    underTheHood: {
      challenge:
        'Recreating classic Fallout 2, Fallout 3, and Cascadia systems faithfully inside Fallout 4 requires extending native C++ engine structures across modern runtime updates and Address Library changes.',
      solution:
        'Built clean, reproducible C++23 + XMake + CommonLibF4 native plugin architectures tailored to each total-conversion project alongside custom Blender/Creation Engine prop pipelines.',
    },
    tags: ['C++23', 'CommonLibF4', 'F4SE', 'Creation Engine', 'Capital Wasteland', 'Project Arroyo', 'Fallout Cascadia', '3D Props'],
    links: [
      { label: 'Capital Wasteland SE', url: 'https://github.com/Pouya69/F4CW-SE', primary: true },
      { label: 'Project Arroyo SE', url: 'https://github.com/Pouya69/F4PA-SE' },
      { label: 'Cascadia Engine-Level', url: 'https://github.com/Pouya69/CAS-Engine-Level-V2' },
    ],
  },
];
