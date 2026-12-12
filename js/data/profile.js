// ============================================================================
// Pouya Salehi — Profile, Live UE 5.9 itch.io Config, Experience & Social Data
// Edit this file directly to update links, status, resume, or connect your
// Unreal Engine 5.9 WASM + WebGPU itch.io embed without touching UI code.
// ============================================================================

export const profile = {
  name: 'Pouya Salehi',
  handle: 'PouYad',
  domain: 'pouyasalehi.com',
  location: 'Coquitlam / Greater Vancouver, BC, Canada',
  email: 'pouya.ps.salehi@gmail.com',
  headline: 'Gameplay & Simulation Programmer · Unreal Engine (C++) · BGS Verified Creator',
  currentStatus: 'Currently: OSI Maritime Systems — Simulation Developer',
  subheadline:
    'Gameplay systems programmer, simulation engineer, and technical artist with 5+ years crafting physics manipulation, dynamic gravity, custom AI & EQS plugins, engine-level C++23 tooling, and real-time XR/virtual production pipelines.',
  portrait: 'media/about/pouya.jpg',
  catPhoto: 'media/about/cat.jpg',
  catName: 'Simba',
  resume: {
    pdfPath: 'resume/Pouya_Salehi_Resume.pdf',
    fileName: 'Pouya_Salehi_Resume.pdf',
    lastUpdatedLabel: 'Latest PDF Resume',
    summaryPoints: [
      { label: 'Current Role', value: 'OSI Maritime Systems — Simulation Developer' },
      { label: 'Core Engines', value: 'Unreal Engine 5 (C++/BP) · Unity (C#) · Creation Engine (C++23) · s&box · Godot' },
      { label: 'Education', value: 'Simon Fraser University — Interactive Arts & Tech + CS (12/2027)' },
      { label: 'Location', value: 'Coquitlam / Greater Vancouver, British Columbia' },
    ],
  },
  metrics: [
    { value: '5+ Years', label: 'Game Development' },
    { value: '25K+', label: 'Shipped Creation Plays' },
    { value: 'BGS', label: 'Verified Creator' },
    { value: 'SIGGRAPH & Signals', label: '2025 Exhibitor' },
  ],
};

// ============================================================================
// Live 3D Game (Unreal Engine 5.9 WASM + WebGPU embedded directly from itch.io)
// How to connect your live build:
//   1. Upload your UE 5.9 HTML5/WASM build to pouyad.itch.io (check
//      "SharedArrayBuffer support" in itch.io Embed Options -> Frame Options).
//   2. Grab the embed iframe src from itch.io -> Distribute -> Embed game
//      (looks like: 'https://itch.io/embed-upload/12345678?color=000000').
//   3. Paste it into `itchEmbedUrl` below and flip `status: 'live'`.
//   Because `defaultToLiveGameWhenReady` is true, pouyasalehi.com will then
//   automatically load the embedded itch.io game by default!
// ============================================================================
export const liveGameConfig = {
  status: 'coming-soon',            // 'coming-soon' | 'live'
  defaultToLiveGameWhenReady: true, // When status === 'live', root domain loads /play/ by default
  itchEmbedUrl: '',                 // e.g. 'https://itch.io/embed-upload/12345678?color=000000'
  itchPageUrl: 'https://pouyad.itch.io',
  engineBadge: 'Unreal Engine 5.9 · WASM + WebGPU',
  hostingBadge: 'Embedded Directly via itch.io (SharedArrayBuffer)',
  estimatedSize: '~200 MB',
  plannedFeatures: [
    {
      code: 'SYS-01',
      title: 'Time Manipulation & Scale Shifting',
      detail: 'Interactive UE5 TimeGun bubbles & 1:1000 macro-micro physics zones inspired by Atom Viscera.',
    },
    {
      code: 'SYS-02',
      title: 'Dynamic Gravity & AI Sandbox',
      detail: 'Custom gravity manipulation and spatial AI test chambers inspired by Gravity Granny & S&Q EQS.',
    },
    {
      code: 'SYS-03',
      title: 'Gameplay <-> Level Sequencer Cameras',
      detail: 'Smooth transitions between live player control and scripted cinematic showcase sequences.',
    },
  ],
};

// ============================================================================
// Social Links (Ordered per preference — ArtStation explicitly LAST)
// ============================================================================
export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@Pouya69',
    url: 'https://github.com/Pouya69',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Pouya Salehi',
    url: 'https://www.linkedin.com/in/pouya-salehi-9437821a8/',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@pouya_gamedev',
    url: 'https://www.youtube.com/@pouya_gamedev',
  },
  {
    id: 'itch',
    label: 'itch.io',
    handle: 'pouyad.itch.io',
    url: 'https://pouyad.itch.io',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@pouyamakes',
    url: 'https://www.instagram.com/pouyamakes/',
  },
  {
    id: 'bethesda',
    label: 'Bethesda Creations',
    handle: 'Verified Creator',
    url: 'https://creations.bethesda.net/en/starfield/details/a58a74fc-3121-4722-a9fd-7d7f0024e647/Outpost_Raids',
  },
  {
    id: 'nexus',
    label: 'Nexus Mods',
    handle: 'PouYad',
    url: 'https://www.nexusmods.com/starfield/mods/18058',
  },
  {
    id: 'artstation',
    label: 'ArtStation',
    handle: 'pouyasalehi',
    url: 'https://pouyasalehi.artstation.com',
  },
];

// ============================================================================
// Experience Timeline (Full 5+ Year Arc — OSI Lead + 2024-2026 + Pre-2024)
// ============================================================================
export const experiences = [
  {
    id: 'osi-maritime',
    role: 'Simulation Engineer / Developer (Internship)',
    company: 'OSI Maritime Systems',
    location: 'Burnaby, BC · On-site',
    period: 'Sep 2026 — Present',
    tag: 'CURRENT ROLE',
    stack: ['Unreal Engine', 'C++', 'Blueprints', 'Data-Oriented Design', 'Level Sequencer'],
    bullets: [
      "Gamifying naval systems' training and building accurate real-time system simulations in Unreal Engine.",
      'Focused on a Data-Oriented Design (DOD) approach to accelerate team-wide content creation and system iteration.',
      'Utilized a hybrid C++ and Blueprints workflow to architect modular, reliable training mechanics.',
      'Engineered Level Sequencer camera systems and Quick-Time Events (QTEs) with seamless transitions between live gameplay and cinematic sequences.',
      'Collaborated directly with artists and the creative director to deliver a realistic, accurate training experience.',
    ],
  },
  {
    id: 'bgs-verified',
    role: 'Official Verified Creator',
    company: 'Bethesda Game Studios — Creations Platform',
    location: 'PC · Xbox · PlayStation 5',
    period: '2025 — Present',
    tag: 'BGS VERIFIED',
    stack: ['Creation Engine', 'Papyrus / Systems', 'UI Architecture', 'Multi-Platform'],
    bullets: [
      'Shipped Starfield Verified Creation "Outpost Raids" across PC, Xbox, and PS5 — reaching 25K+ plays and earning a featured slot in the popular Star Wars Genesis modpack.',
      'Shipped Fallout 4 Verified Creation "Notes and HOLO Tab and Keyring", overhauling Pip-Boy inventory UX with standalone Notes/Holo tabs and a collapsible Keyring.',
    ],
  },
  {
    id: 'sfu-ispace',
    role: 'Experience Designer & Environment Artist — XR/VR',
    company: 'Simon Fraser University · iSpace Lab',
    location: 'Surrey, BC · Hybrid',
    period: 'Jun 2025 — Aug 2026',
    tag: 'SIGNALS 2025',
    stack: ['Unity XR', 'Quest 3', 'C#', 'Audio-Reactive VFX', 'Custom QTE Timeline'],
    bullets: [
      'Co-developed "Echoes of Me" in a three-person team for Quest 3 — featured in both the Main Exhibition and Beta Lounge at Signals Creative Tech Expo 2025.',
      'Built real-time voice/audio-reactive particle body VFX systems, body-swapping interactions, gravity mechanics, and a custom QTE-driven narrative timeline.',
      'Designed immersive virtual landscapes and led iterative QA playtests incorporating feedback from 100+ expo visitors and artists.',
    ],
  },
  {
    id: 'studio-siat',
    role: 'Technical Artist & Developer',
    company: 'Studio SIAT · Simon Fraser University',
    location: 'Surrey, BC · Hybrid',
    period: 'Nov 2025 — Feb 2026',
    tag: 'VIRTUAL PRODUCTION',
    stack: ['Unity', 'C#', 'Custom Shaders', 'Post-Processing', 'Unity Timeline'],
    bullets: [
      'Co-developed the debut animated trailer for SFU Cappuverse Gen 2 VTubers (Wren Akane & AP0110) alongside directors and art leads.',
      'Engineered a custom hybrid PBR + Cel-Shaded (high-contrast B&W + selective crimson/color) lighting, shader, and post-processing workflow.',
      'Built asset-to-Timeline integration pipelines, sequenced imported and custom camera motions, and wrote custom C# Timeline events for physics movements and slow motion.',
    ],
  },
  {
    id: 'sfu-mocap-teacher',
    role: 'Teacher — Motion Capture & Animation Systems',
    company: 'Simon Fraser University (Freelance)',
    location: 'Surrey, BC · On-site',
    period: 'Aug 2025',
    tag: 'TEACHING',
    stack: ['Autodesk MotionBuilder', 'Unity', 'Mocap Cleanup Pipelines'],
    bullets: [
      'Co-taught a motion capture cleanup and retargeting workshop demonstrating production pipelines from MotionBuilder into Unity and 3D engines.',
      "Updated SFU's official motion capture cleanup curriculum and produced the MotionBuilder 2026 tutorial playlist used by SFU students.",
    ],
  },
  {
    id: 'pcca-senior-ta',
    role: 'Senior Technical Artist (VFX & Interaction)',
    company: 'Pacific Coastal Computing Association',
    location: 'Vancouver, BC · Hybrid',
    period: 'Jan 2025 — Jul 2025',
    tag: 'SIGGRAPH 2025',
    stack: ['Unreal Engine 5', 'C++', 'Niagara VFX', 'Live Link / Mocap', 'Virtual Cameras'],
    bullets: [
      'Designed and built "Forest Wild XR" in UE5 for our own SIGGRAPH 2025 booth, where live motion-captured dancers dynamically altered weather, trees, and wildfire chaos in real time.',
      'Created custom Niagara fireball VFX integrated into narrative story beats and engineered Level Sequencer QTE logic to pause/resume live cinematics.',
      'Built a runtime Virtual Camera (Peel VCam) pipeline for live event-driven recording and delivered the core interactive prototype within a 2-week sprint.',
    ],
  },
  {
    id: 'sfu-mocap-director',
    role: 'Mocap Director & Data Specialist (Internship)',
    company: 'Simon Fraser University',
    location: 'Surrey, BC · Hybrid',
    period: 'Dec 2024 — Feb 2025',
    tag: 'MOCAP',
    stack: ['Autodesk MotionBuilder', 'Shot Direction', 'Character Animation'],
    bullets: [
      'Directed a team of students coordinating shot lists, stage setup, and execution of live motion capture shoots.',
      'Streamlined MotionBuilder data cleanup workflows, increasing animation accuracy while reducing manual retargeting time, and trained teammates.',
    ],
  },
  {
    id: 'pre-2024-indie',
    role: 'Independent Gameplay Programmer & Software Developer',
    company: 'Independent Projects, Engine Modding & Prototyping',
    location: 'British Columbia · Remote',
    period: '2021 — 2024',
    tag: '5+ YR FOUNDATION',
    stack: ['Unreal Engine', 'Unity', 'Godot', 'Creation Engine', 'C++', 'C#', 'Python'],
    bullets: [
      'Built foundational gameplay systems, custom physics prototypes, A* pathfinding and AI state machines, shaders, and rapid game jam projects across Unreal Engine, Unity, Godot, and Creation Engine.',
      'Developed automation scripts, tooling, and full-stack software utilities in Python, C++, C#, and JavaScript — bridging software engineering fundamentals with interactive game development.',
    ],
  },
];

// ============================================================================
// Skills Matrix
// ============================================================================
export const skillGroups = [
  {
    code: '01',
    title: 'Languages',
    items: ['C++ / C++23', 'C#', 'Unreal Blueprints', 'Python'],
  },
  {
    code: '02',
    title: 'Engines & Platforms',
    items: ['Unreal Engine 5', 'Unity (3D & XR)', 'Creation Engine (Starfield / FO4)', 's&box (Source 2)', 'Godot', 'Meta Quest 3 / PCVR'],
  },
  {
    code: '03',
    title: 'Gameplay & AI Systems',
    items: [
      'Data-Oriented Design (DOD)',
      'Custom Physics & 6-Axis Gravity',
      'Time Manipulation & Scaling',
      'Environment Query Systems (EQS)',
      '3D Surface NavMesh & Quaternions',
      'Behavior Trees & Bossfight Design',
    ],
  },
  {
    code: '04',
    title: 'Virtual Production & Tech Art',
    items: [
      'Level Sequencer & Camera Blending',
      'Live Motion Capture & Virtual Cameras',
      'Niagara & Audio-Reactive VFX',
      'Hybrid PBR + Cel-Shaded Shaders',
      'Autodesk MotionBuilder',
      'Blender & Maya',
    ],
  },
];

// ============================================================================
// About & Inspirations
// ============================================================================
export const aboutData = {
  intro:
    "I'm a gameplay & simulation programmer who thrives at the boundary between deep technical engineering and creative direction. Whether I'm writing multithreaded AI query plugins, reverse-engineering C++23 engine hooks, directing live motion capture dancers, or prototyping physics toys that bend time and gravity, my goal is the same: make complex systems feel effortless and unforgettable to play.",
  bridgeNote:
    'Having worked across Naval Simulation, Games, XR/VR, Virtual Production, and Live Motion Capture, I act as a technical bridge, translating directly between creative directors, artists, choreographers, researchers, and engineers like myself!',
  inspirations: [
    {
      studio: 'Remedy Entertainment',
      note: 'Pushing high-concept gameplay built around physics, surreal architecture, and time manipulation.',
    },
    {
      studio: 'Valve Corporation',
      note: 'Leading gameplay innovation, tactile physical interaction, and constantly pushing what is possible.',
    },
  ],
  hobbies: ['Fallout 4 & Total Conversion Modding', 'DOOM: The Dark Ages', 'Gym & Lifting', 'Movies', 'Always Learning New Tech'],
};
