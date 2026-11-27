// Add real screenshot paths and URLs here when project media is ready.
window.PORTFOLIO_PROJECTS = [
  {
    id: "ue5-quest-demo",
    number: "03",
    title: "Repair the Windmill | Quest Design Demo",
    type: "Unreal Engine 5 / Individual Project",
    detailType: "Unreal Engine 5 / Blueprint / Quest Design",
    discipline: "Quest Design",
    galleryPreview: true,
    summary: "Independently designed and implemented a windmill repair main quest using Unreal Engine 5 and Blueprints, including NPC dialogue, item collection, quest turn-in, and completion feedback. Implemented quest state management, dynamic dialogue, quest tracking, and on-screen objective guidance.",
    description: "Independently designed and implemented a multi-stage main quest about repairing a windmill using Unreal Engine 5 and Blueprints. Players obtain the quest through NPC dialogue, find and deliver lost items, and ultimately repair the windmill. The project demonstrates quest flow design, Blueprint implementation, and the development of quest guidance systems.",
    contributions: [
      "Built a Blueprint quest system with an Actor Component (BPC_QuestManager) to centrally manage quest state and progress.",
      "Defined quest stages using an Enum and used SetMainQuestStage to advance the flow while refreshing the quest tracker and objective guidance.",
      "Stored NPC dialogue in Structs and arrays, dynamically selecting lines based on NPC identity and the current quest stage.",
      "Created a reusable BP_NPCBase for interaction detection, dynamic dialogue, and repeat conversations at different quest stages.",
      "Built dialogue UI with Widget Blueprints (UMG), using the Player Controller to manage input modes and character movement during conversations.",
      "Created a reusable BP_QuestItem, using an Enum to distinguish item types and Boolean variables to record pickups and check completion conditions.",
      "Built a persistent WBP_QuestTracker that updates quest descriptions based on the current stage and item collection state.",
      "Used BP_QuestMarker and WBP_QuestMarker for objective markers, supporting multiple targets, target names, and real-time distance calculations.",
      "Projected target world coordinates onto the screen using Project World Location to Widget Position, with Vector2D operations for screen-edge positioning.",
      "Combined camera orientation, direction vectors, and Dot Product calculations to determine the relative direction of off-screen targets and targets behind the camera.",
      "Switched NPC and item markers according to quest progress, automatically hiding guidance when items are collected or the quest is completed.",
      "Used Event Tick, Delta Seconds, and Add Local Rotation to rotate the windmill blades, controlling their rotation state through custom events."
    ],
    cardHighlights: ["Quest state management", "Dynamic NPC dialogue", "Item collection and delivery", "Dynamic quest guidance"],
    highlights: ["State-driven quest flow", "Reusable NPC and item interactions", "Stage-based dynamic dialogue", "Multi-target quest tracking", "Screen-edge and rear-target guidance", "Windmill rotation and scene feedback"],
    technologies: ["Unreal Engine 5", "Blueprint", "UMG", "Actor Component", "Enum", "Struct", "Enhanced Input", "Vector Math"],
    images: [
      { src: "assets/images/projects/windmill-01-npc-guidance.png", label: "Quest tracker and NPC guidance" },
      { src: "assets/images/projects/windmill-02-npc-dialogue.png", label: "Engineer dialogue" },
      { src: "assets/images/projects/windmill-03-offscreen-guidance.png", label: "Off-screen objective guidance" },
      { src: "assets/images/projects/windmill-04-multiple-objectives.png", label: "Multiple quest objectives" },
      { src: "assets/images/projects/windmill-05-item-search.png", label: "Searching for lost items" },
      { src: "assets/images/projects/windmill-06-item-delivery.png", label: "Item delivery dialogue" },
      { src: "assets/images/projects/windmill-07-quest-completion.png", label: "Quest completion feedback" }
    ],
    links: []
  },
  {
    id: "ue5-individual-game",
    number: "01",
    title: "Broken Throne",
    type: "Unreal Engine 5 / Individual Project",
    discipline: "Complete Game Flow",
    summary:
      "Broken Throne is a third person action game independently designed and developed by me. Using a Soulslike and ARPG-style combat system, players explore a dungeon, defeat enemies, and overcome the final boss to complete the prologue level.",
    description:
      "Broken Throne is an individual third person action game project developed in Unreal Engine 5. The player takes the role of an exiled prince exploring a dark dungeon, fighting enemies, collecting resources, and eventually challenging the boss. The project implements a complete game flow, including a main menu, story introduction, playable level, pause menu, death screen, boss fight, and completion screen. The core gameplay is built around melee attack combos, stamina management, blocking, dodging, enemy lock-on, healing potions, and chest interactions.",
    contributions: [
      "Used Unreal Engine 5 and Blueprints to build a complete third person action game flow.",
      "Implemented player movement, camera control, melee attacks, dodge, block, enemy lock-on, and interaction systems.",
      "Built a stamina based combat system where attacking, defending, dodging, and skills create resource trade-offs.",
      "Created a three-hit normal attack combo and heavy attack logic, using animation notifies for damage detection.",
      "Implemented healing potion usage and chest interaction systems.",
      "Used Behavior Tree to build normal enemy AI with patrol, player detection, chase, and attack states.",
      "Added random cooldown timing to enemy attacks to make combat rhythm feel more natural.",
      "Designed a multi-phase boss fight with normal combos, knockback, thrust attacks, area attacks, and dash skills.",
      "Used Timeline, Lerp Vector, and SetActorLocation to implement stable boss dash movement.",
      "Built UI and audio feedback systems for health, stamina, potion count, enemy health bars, tutorials, and menus.",
      "Added save/load support in the start menu and pause menu, and allowed loading the latest save after death."
    ],
    highlights: [
      "Melee combos and stamina",
      "Normal enemy AI",
      "Multi-phase boss fight",
      "Level and interaction systems"
    ],
    technologies: [
      "Unreal Engine 5",
      "Blueprints",
      "Behavior Tree",
      "Gameplay Systems",
      "UI Widgets",
      "Animation Montage",
      "Level Design",
      "Audio"
    ],
    images: [
      {
        src: "assets/images/projects/Individual game.png",
        label: "Game preview"
      },
      {
        src: "assets/images/projects/Individualgame Boss Fight.png",
        label: "Individual game boss fight"
      },
      {
        src: "assets/images/projects/Individualgame Player Attack Combo.png",
        label: "Individual game player attack combo"
      },
      {
        src: "assets/images/projects/Individualgame Boss Attack Combo.png",
        label: "Individual game boss attack combo"
      },
      {
        src: "assets/images/projects/Individual game Player Skill and Dodge.png",
        label: "Player skill and dodge"
      },
      {
        src: "assets/images/projects/Individualgame Enemy Behaviour Tree.png",
        label: "Enemy behaviour tree"
      },
      {
        src: "assets/images/projects/Individualgame Start Menu Button.png",
        label: "Start menu"
      }
    ],
    links: [
      { label: "GitHub Source", href: "https://github.com/sdaday/WM9M6Game", placeholder: "" },
      { label: "Gameplay Video", video: "assets/videos/projects/broken-throne-gameplay.mp4", placeholder: "" }
    ]
  },
  {
    id: "programming-algorithms",
    number: "02",
    title: "Programming and Fundamental Algorithms",
    type: "C++ / 2D Pixel Game / Gameplay Programming / Algorithms",
    discipline: "Gameplay Programming",
    summary:
      "A C++ 2D pixel game featuring a virtual camera, finite and infinite tile maps, enemy spawning, projectile combat, AOE attacks, item buffs, collision detection, and binary save/load support.",
    description:
      "A C++ pixel style 2D game developed using the GamesEngineeringBase framework. The player explores a tile based map, fights enemies, collects items, gains score, and survives for as long as possible. The project demonstrates object oriented programming, real-time game loop design, file I/O, gameplay logic, collision systems, and performance-aware implementation.",
    contributions: [
      "Implemented a 2D virtual camera system that converts world space to screen space.",
      "Added camera following logic so the viewport stays centred on the player.",
      "Implemented finite map boundary control and infinite map scrolling using modular arithmetic.",
      "Built a data driven tile map system that loads map data from external files.",
      "Implemented finite and infinite map modes.",
      "Designed NPC enemy spawning logic, including off-screen spawning and circular spawning around the player in infinite mode.",
      "Added multiple enemy types with different health, speed, appearance, and behaviour.",
      "Implemented difficulty scaling by reducing enemy spawn intervals over time.",
      "Implemented enemy movement towards the player using direction vectors and delta time.",
      "Added a stationary shooter enemy type that fires projectiles at the player.",
      "Built collision systems for hero vs enemy, hero vs terrain, projectile vs enemy, and enemy projectile vs hero.",
      "Used circular collision for smoother hero-enemy interaction and tile based blocking for terrain.",
      "Implemented automatic attack logic that targets the nearest enemy in range.",
      "Implemented an AOE attack system that selects enemies in range and prioritises high HP targets.",
      "Added item spawning and temporary buff effects.",
      "Implemented score, FPS display, bitmap font rendering, and game state display.",
      "Implemented a binary save/load system for hero state, enemy state, item state, map type, score, time, and game-over state.",
      "Tested performance in finite and infinite map modes, with stable real-time FPS."
    ],
    highlights: [
      "2D pixel game",
      "Virtual camera",
      "Infinite maps",
      "Enemy AI",
      "Projectile combat",
      "Save/load system"
    ],
    technologies: [
      "C++",
      "GamesEngineeringBase",
      "OOP",
      "Data Structures",
      "File I/O",
      "Visual Studio"
    ],
    images: [
      {
        src: "assets/images/projects/Programming and Fundamental Algorithms.png",
        label: "2D pixel game with tile map, enemies, projectiles, score, and FPS display"
      }
    ],
    links: [
      { label: "GitHub Source", href: "https://github.com/sdaday/courseworkGame", placeholder: "" }
    ]
  },
  {
    id: "directx12-graphics",
    number: "03",
    title: "DirectX 12 Computer Graphics",
    type: "C++ / DirectX 12 / Real-Time Graphics / FPS Prototype",
    discipline: "Real-Time Graphics",
    summary:
      "A DirectX 12 graphics and gameplay prototype featuring texture mapping, normal mapping, GPU instancing, FPS camera control, projectile combat, AABB collision, and stable high FPS performance.",
    description:
      "A DirectX 12 real-time graphics project that combines rendering features with a simple first person gameplay loop. The project includes textured and normal mapped objects, data driven level loading, alpha testing, GPU instancing, a first person camera, projectile shooting, enemy states, AABB collision, and a skydome.",
    contributions: [
      "Implemented texture loading using stbi and uploaded textures to GPU resources.",
      "Created shader resource views and descriptor heap based texture binding.",
      "Implemented normal mapping by converting texture samples from [0, 1] to [-1, 1] and evaluating lighting in tangent space.",
      "Added data driven level loading from text files using model type, position, rotation, and scale values.",
      "Implemented alpha testing for cutout textures to avoid sorting issues caused by transparency.",
      "Implemented GPU instancing for repeated tree geometry using shared mesh buffers and per-instance transform buffers.",
      "Implemented a first person camera using position, yaw, pitch, mouse input, and pitch clamping.",
      "Added projectile spawning from a camera space muzzle offset.",
      "Implemented enemy hit logic, health reduction, hit animation state, attack animation state, and enemy removal on death.",
      "Implemented AABB collision between player and static objects.",
      "Added a skydome rendered as a background.",
      "Evaluated real-time performance using frame time and FPS, maintaining around 239 to 240 FPS during testing."
    ],
    highlights: [
      "Real-time rendering",
      "Normal mapping",
      "GPU instancing",
      "First person camera",
      "AABB collision"
    ],
    technologies: [
      "C++",
      "DirectX 12",
      "HLSL",
      "Descriptor Heap",
      "Rendering Pipeline"
    ],
    images: [
      {
        src: "assets/images/projects/DirectX 12 Computer Graphics Project.png",
        label: "DirectX 12 first person scene"
      }
    ],
    links: [
      { label: "GitHub Source", href: "https://github.com/sdaday/CG_Assessment", placeholder: "" }
    ]
  },
  {
    id: "advanced-graphics",
    number: "04",
    title: "Advanced Computer Graphics",
    type: "C++ / Physically Based Rendering / Path Tracing / Global Illumination",
    discipline: "Offline Rendering",
    summary:
      "A C++ physically based renderer extending a path tracer with BVH acceleration, tile based multithreading, environment lighting, Open Image Denoise, BSDF materials, and Instant Radiosity.",
    description:
      "A C++ physically based renderer developed for Advanced Computer Graphics coursework. The project extends a base path tracer with acceleration, multithreading, environment lighting, denoising, material models, and an alternative light transport method based on Instant Radiosity.",
    contributions: [
      "Implemented a Bounding Volume Hierarchy to accelerate ray-scene intersection.",
      "Used AABB based BVH nodes to skip triangle groups during camera ray, bounce ray, and shadow ray intersection.",
      "Added tile based multithreaded rendering to improve CPU utilisation.",
      "Divided the film into 128 x 128 render tiles and used an atomic tile counter for worker thread scheduling.",
      "Implemented environment lighting using latitude-longitude environment maps.",
      "Built importance sampling for environment maps using luminance weighted by sin(theta).",
      "Added environment evaluation for rays that escape the scene.",
      "Integrated Intel Open Image Denoise to reduce Monte Carlo noise.",
      "Stored colour, albedo, and normal buffers for denoising.",
      "Implemented multiple BSDF based material models through a shared material interface.",
      "Supported diffuse, Oren-Nayar, mirror, glass, plastic, dielectric, conductor, and layered materials.",
      "Implemented Instant Radiosity using light tracing and Virtual Point Lights.",
      "Generated VPLs from light paths hitting non-specular surfaces.",
      "Gathered VPL contribution during camera rendering to approximate diffuse indirect illumination.",
      "Compared standard path tracing and Instant Radiosity under the same render time.",
      "Reflected on sampling limitations, VPL artifacts, regularisation, and future improvements."
    ],
    highlights: [
      "Path tracing",
      "BVH acceleration",
      "Multithreaded rendering",
      "Environment lighting",
      "Image denoising",
      "Instant Radiosity"
    ],
    technologies: [
      "C++",
      "Path Tracing",
      "BVH",
      "Multithreading",
      "Open Image Denoise",
      "BSDF Materials"
    ],
    images: [
      {
        src: "assets/images/projects/Advanced Computer Graphics Path Tracing.png",
        label: "Path Tracing"
      },
      {
        src: "assets/images/projects/Advanced Computer Graphics Light Traing.png",
        label: "Light Tracing"
      }
    ],
    links: [
      { label: "GitHub Source", href: "https://github.com/sdaday/ACG-Assessment", placeholder: "" }
    ]
  },
  {
    id: "games-engineering",
    number: "05",
    title: "Games Engineering",
    type: "C++ / CPU Rasterizer Optimisation / Networking / ImGui",
    discipline: "Systems Engineering",
    summary:
      "A C++ systems project combining CPU rasterizer optimisation, multithreaded rendering, screen space striping, triangle binning, and a WinSock + Dear ImGui online chat room.",
    description:
      "A Games Engineering coursework project split into two parts. The first part optimises a CPU rasterizer through single threaded optimisation and multithreaded rendering. The second part implements a networked chat room using WinSock TCP networking and Dear ImGui.",
    contributionGroups: [
      {
        title: "Part 1 / Rasterizer Optimisation",
        items: [
          "Optimised a baseline CPU rasterizer in two phases: single threaded optimisation and multithreaded rendering.",
          "Cached screen width and height to reduce repeated getter calls and conversions.",
          "Added a per-vertex transform cache so shared vertices are transformed once per frame rather than repeatedly inside triangle loops.",
          "Precomputed inverse triangle area to reduce divisions in the inner pixel loop.",
          "Replaced repeated barycentric cross product calculations with edge function based rasterization.",
          "Moved the depth test before expensive shading work to reduce wasted per-pixel computation.",
          "Normalised light direction once per triangle instead of once per pixel.",
          "Cached triangle bounds as integer values before entering the rasterization loop.",
          "Implemented screen space striping so each worker thread writes to its own framebuffer stripe.",
          "Used a fixed thread pool to avoid creating and joining threads every frame.",
          "Added triangle binning so each stripe only processes relevant triangles.",
          "Created a custom stress test scene to evaluate overdraw, geometry load, and workload imbalance.",
          "Compared baseline, optimised, and multithreaded performance across multiple scenes."
        ]
      },
      {
        title: "Part 2 / Online Chat Room",
        items: [
          "Implemented a C++ client-server chat room using WinSock TCP networking.",
          "Used a central server to handle multiple client connections.",
          "Used select based I/O multiplexing instead of one thread per connection.",
          "Designed a lightweight text based message protocol.",
          "Supported username registration, public broadcast messages, direct messages, and online user list updates.",
          "Implemented socket-to-username and username-to-socket mapping for message routing.",
          "Built an ImGui client interface with a public chat log, online user panel, and private DM windows.",
          "Added per-user DM windows with separate message histories.",
          "Added audio feedback for incoming public and private messages.",
          "Used event based client GUI updates for connection, disconnection, broadcast messages, DMs, errors, and user list changes."
        ]
      }
    ],
    highlights: [
      "CPU rasterizer",
      "Performance optimisation",
      "Multithreaded rendering",
      "Thread pool",
      "TCP chat room",
      "Private messaging"
    ],
    technologies: [
      "C++",
      "CPU Rasterizer",
      "Multithreading",
      "Thread Pool",
      "WinSock TCP",
      "Dear ImGui"
    ],
    images: [
      {
        src: "assets/images/projects/预览.png",
        label: "Rasterizer preview scene"
      },
      {
        src: "assets/images/projects/Games Engineering Original version.png",
        label: "Original rasterizer performance test"
      },
      {
        src: "assets/images/projects/Games Engineering Optimization version.png",
        label: "Single threaded optimised rasterizer performance test"
      },
      {
        src: "assets/images/projects/Games Engineering Multithreading version.png",
        label: "Multithreaded rasterizer performance test"
      },
      {
        src: "assets/images/projects/Games Engineering Chatroom.png",
        label: "Dear ImGui online chat room with public messages and private DM"
      }
    ],
    links: [
      { label: "Rasterizer Optimised", href: "https://github.com/sdaday/Rasterizer_op", placeholder: "" },
      { label: "Rasterizer Multithreaded", href: "https://github.com/sdaday/Rasterizer_MT", placeholder: "" },
      { label: "Chat Server", href: "https://github.com/sdaday/Server", placeholder: "" },
      { label: "ImGui Chat Client", href: "https://github.com/sdaday/imgui_examples", placeholder: "" }
    ]
  },
  {
    id: "ue5-environment-systems",
    number: "06",
    title: "Skyfire Uprising | Level 3 Naval Combat",
    type: "Unreal Engine 5 / Team Game / Level 3",
    discipline: "Gameplay Design / Technical Art",
    summary:
      "A six-person team's naval level for the class-wide, seven-level Skyfire Uprising game. My work covered combat and environment design, the sky system, and ocean materials; teammates implemented the ship and enemy gameplay logic.",
    document: "skyfire",
    highlights: [
      "Combat design",
      "Weather and fog design",
      "Sky system",
      "Ocean materials"
    ],
    technologies: [
      "Unreal Engine 5",
      "Blueprint",
      "Niagara",
      "Material"
    ],
    images: [
      {
        src: "assets/images/skyfire/gameplay-21.png",
        label: "Skyfire Uprising level 3 naval combat"
      }
    ],
    links: [
      { label: "GitHub Source", href: "https://github.com/sdaday/GEDD_Level3", placeholder: "" }
    ]
  }
];
