// Edit this file to update the portfolio.
const profile = {
  "name": "Manuel Vecchi",
  "email": "manuelvecchi.designer@gmail.com",
  "intro": "I design gameplay systems, build playable experiences and explore how games can make people feel.",
  "bio": [
    "I live and breathe Game Design. From video games to board games, escape rooms and educational projects, I’ve dedicated my professional journey to creating experiences that matter.",
    "I’m a Game Designer, co-founder of Bob’s Cult Studio and creator and director of Necrologium. What drives me is creating worlds for players to explore and sharing a creative vision through experiences they can actively live through.",
    "I’m determined, goal-oriented and always willing to learn from my mistakes. My approach combines systems thinking, technical implementation and continuous iteration."
  ],
  "quote": "To give back to players what games have given to me.",
  "principles": [
    [
      "Iteration over ego.",
      "Never become too attached to an idea. Test it, learn from its failures and improve it."
    ],
    [
      "Design for the player.",
      "Design should adapt to its audience, not the other way around."
    ],
    [
      "Meaning through mechanics.",
      "Player actions should contribute to the narrative and shape the emotions an experience is intended to evoke."
    ],
    [
      "Make ideas playable.",
      "Prototype early. Turn assumptions into something we can test, understand and improve."
    ]
  ],
  "skills": [
    "Gameplay Design",
    "Systems Design",
    "Technical Design",
    "Puzzle & Level Design",
    "Narrative Design",
    "UX & Gamification",
    "Game Direction",
    "Production"
  ],
  "tools": [
    "Unity",
    "PlayMaker",
    "C#",
    "Unreal Engine / Blueprints",
    "HacknPlan",
    "Jira",
    "Miro",
    "GitHub"
  ],
  "timeline": [
    [
      "2026 — Present",
      "Bob’s Cult Studio",
      "Co-founder / Game Designer / Project Manager",
      "Independent studio and external client production."
    ],
    [
      "2024 — 2026",
      "Escape4Change",
      "Intern → Game Designer",
      "15 applied game design projects; promoted after six months.",
      "escape4change"
    ],
    [
      "2025",
      "Necrologium",
      "Game Director & Lead Game Designer",
      "Commercial release on Steam.",
      "necrologium"
    ],
    [
      "2023 — Graduation",
      "Event Horizon School",
      "Game Design & Development",
      "Three-year programme; academic prototypes and game jams."
    ]
  ],
  "links": {
    "linkedin": "https://www.linkedin.com/in/manuel-vecchi-designer/",
    "cv": "assets/Manuel_Vecchi_Game_Designer_Resume.pdf"
  },
  "portrait": "assets/manuel-portrait.webp"
};

const projects = [
  {
    "id": "necrologium",
    "links": [
      [
        "VIEW ON STEAM",
        "https://store.steampowered.com/app/3448870/Necrologium/"
      ],
      [
        "IVGA 2026 NOMINATION",
        "https://gamesinitaly.it/listing/necrologium/"
      ]
    ],
    "video": "assets/necrologium-trailer-web.mp4",
    "videoPoster": "assets/necrologium.webp",
    "videoPreload": "metadata",
    "title": "Necrologium",
    "category": "Video games",
    "type": "Commercial release / PC",
    "role": "Game Director & Lead Game Designer",
    "status": "Released · 2025",
    "symbol": "N / 01",
    "tint": "#675147",
    "image": "assets/necrologium.webp",
    "featured": true,
    "skills": [
      "Gameplay",
      "Systems",
      "Technical",
      "Narrative",
      "Puzzle",
      "Leadership",
      "UX"
    ],
    "summary": "A diegetic investigative adventure combining autopsy, alchemy and occult deduction to explore violence against women.",
    "facts": [
      [
        "Development",
        "18 months"
      ],
      [
        "Team directed",
        "10 part-time developers"
      ],
      [
        "Cases designed & implemented",
        "7"
      ],
      [
        "Playtest participants",
        "Dozens (~100)"
      ],
      [
        "Average playtime",
        "~2h / 3h experience"
      ],
      [
        "Recognition",
        "IVGA 2026 nominee"
      ],
      [
        "Engine",
        "Unity"
      ],
      [
        "Steam reviews",
        "90% positive (31)"
      ]
    ],
    "note": "Steam review snapshot checked 29 November 2026 (31 reviews); rating may change. Playtime and playtest participation are approximate.",
    "sections": [
      [
        "Gameplay & systems design",
        [
          "Co-designed all gameplay mechanics as part of a two-person design team, connecting four investigative areas into a coherent diegetic experience.",
          "Introduced an alchemy laboratory to reduce brute-force solutions. After the redesign, playtesters read clues more carefully and relied less on random attempts.",
          "Balanced complexity through repeated playtests, introducing tools gradually and combining familiar mechanics to avoid frustration."
        ],
        {
          "diagram": {
            "label": "CORE LOOP / BEFORE & AFTER",
            "before": [
              "Autopsy",
              "Daguerreotype",
              "Investigation board"
            ],
            "after": [
              "Autopsy",
              "Daguerreotype",
              "Laboratory",
              "Investigation board"
            ],
            "note": "The laboratory turns a weak trial-and-error step into a reasoning step."
          },
          "media": [
            [
              "assets/necrologium-lab.webp",
              "Alchemy laboratory used to develop the investigative photographs."
            ],
            [
              "assets/necrologium-book.webp",
              "Potion and ingredient reference material supporting the laboratory gameplay."
            ]
          ]
        }
      ],
      [
        "Case design & narrative",
        [
          "Designed and implemented seven complete investigative cases, owning their narrative structure, puzzle logic, progression and in-engine interactions.",
          "Worked backwards from each intended discovery, distributing evidence across bodies, environments and narrative clues. Designed the final case around converging dependencies and tarot-linked clues.",
          "Connected the victims’ stories to the red-haired girl and Lilith, using player actions to reinforce the game’s themes of abuse and revenge."
        ],
        {
          "diagram": {
            "label": "BACKWARD PUZZLE DESIGN",
            "after": [
              "Define mechanic",
              "Define solution",
              "Reverse-engineer clues",
              "Distribute evidence",
              "Playtest & iterate"
            ]
          },
          "media": [
            [
              "assets/necrologium-cases.webp",
              "High-level relationship map used to reason about the sequence of cases and the victim / murderer chain."
            ],
            [
              "assets/necrologium-finalcase.webp",
              "Final-case design diagram connecting characters, clue objects, tarot outcomes and the final mask reveal."
            ],
            [
              "assets/necrologium-room.webp",
              "Explorable autopsy room from the released game."
            ],
            [
              "assets/necrologium-autopsy.webp",
              "Autopsy scene: evidence gathering is framed as a direct, diegetic interaction."
            ]
          ]
        }
      ],
      [
        "Technical design & implementation",
        [
          "Designed the requirements for a custom Behaviour Tree Editor, collaborating step by step with programmers through GDD specifications and technical calls.",
          "Used the tool to implement dialogues, animations, interactions, dossier entries and object unlocks. Both designers could author gameplay independently while programmers focused on the backend.",
          "Implemented mouse-driven scalpel interactions using spline-based animations, linking player input to animated responses on character models."
        ],
        {
          "diagram": {
            "label": "DESIGNER-FACING TOOL / CONCEPTUAL",
            "after": [
              "Design requirements",
              "Programmer-built nodes",
              "Designer-authored behaviour trees",
              "In-game content"
            ],
            "note": "Two designers could implement gameplay independently."
          },
          "media": [
            [
              "assets/necrologium-behaviour-tree.png",
              "Original Unity Behaviour Tree Editor: an interaction sequence connects player control, movement, dialogue and dossier unlocking. Click to inspect the full screenshot."
            ]
          ],
          "video": {
            "src": "assets/necrologium-scalpel.mp4",
            "label": "IMPLEMENTATION IN ACTION / MOUSE-DRIVEN SCALPEL",
            "notice": "Fictional autopsy imagery."
          }
        }
      ],
      [
        "Direction & production",
        [
          "Directed ten part-time developers over 18 months, aligning department leads with project goals and coordinating work through HacknPlan.",
          "Co-authored and maintained the GDD with the other designer, linking production tasks to design specifications and clarifying new features in calls.",
          "Reduced scope from 12 to 7 cases to preserve pacing, production feasibility and team well-being.",
          "Reviewed deliverables directly in Unity and provided targeted feedback to keep implementation aligned with the design."
        ],
        {
          "diagram": {
            "label": "SCOPE MANAGEMENT",
            "after": [
              "7 complete cases"
            ],
            "note": "Scope reduction protected pacing and production feasibility.",
            "before": [
              "12 planned cases"
            ]
          }
        }
      ],
      [
        "Playtesting & iteration",
        [
          "Conducted dozens of playtest sessions, reaching dozens of participants (approximately 100 overall) across private sessions, Steam beta builds and gaming events.",
          "Collected feedback through direct observation, notes, questionnaires and post-session interviews; used findings to refine difficulty, onboarding and puzzle readability.",
          "Clarified potion-book visibility and ingredient descriptions when players struggled to connect ingredients to causes of death, preserving the diegetic interface."
        ],
        {
          "media": [
            [
              "assets/necrologium-autopsy-tray.webp",
              "Readable tools and extracted evidence from the autopsy area."
            ],
            [
              "assets/necrologium-board.webp",
              "Investigation board where players connect evidence and reconstruct each case."
            ],
            [
              "assets/necrologium-knife.webp",
              "Inspectable evidence presented through a diegetic close-up interface."
            ]
          ]
        }
      ],
      [
        "Results",
        [
          "Released on Steam in September 2025 and nominated for Best Italian Debut Game at the Italian Video Game Awards 2026.",
          "Recorded approximately two hours of average playtime for an experience designed to last around three hours.",
          "Player feedback particularly praised the narrative depth, social message and combination of occult themes with autopsy mechanics."
        ],
        {}
      ]
    ]
  },
  {
    "id": "late-train",
    "title": "Late Train",
    "category": "Video games",
    "type": "Academic prototype",
    "role": "Game Designer & Technical Game Designer",
    "status": "Prototype",
    "symbol": "LT / 02",
    "tint": "#3f6260",
    "image": "assets/late-train-gameplay.webp",
    "skills": [
      "Gameplay",
      "Technical",
      "Systems",
      "UX"
    ],
    "summary": "A playable train simulator exploring cognitive overload, intentional friction and emotional design under time pressure.",
    "facts": [
      [
        "Development",
        "1 month"
      ],
      [
        "Team",
        "2 people"
      ],
      [
        "Initial playtest",
        "30 participants"
      ],
      [
        "Gameplay implementation",
        "Full ownership"
      ],
      [
        "Tools",
        "Unity / PlayMaker"
      ]
    ],
    "sections": [
      [
        "Gameplay & systems design",
        [
          "Designed signal-specific command sequences under time pressure, requiring players to read railway signals and consult a deliberately cumbersome manual.",
          "Designed difficulty progression around signal complexity, making more demanding sequences increasingly frequent as levels advance.",
          "Combined overheating, audiovisual distractions and time pressure to create cognitive overload and pressure-induced mistakes. Collaborated with the artist on the manual."
        ],
        {
          "diagram": {
            "label": "COGNITIVE PRESSURE",
            "after": [
              "Recognise signal",
              "Consult manual",
              "Execute sequence",
              "Manage heat & feedback",
              "Repeat"
            ],
            "note": "Multiple competing demands create intentional cognitive overload."
          },
          "media": [
            [
              "assets/late-manual.webp",
              "Original manual page: similar visual signals require different command sequences."
            ],
            [
              "assets/late-signals.webp",
              "Railway signal variations from the original prototype."
            ],
            [
              "assets/late-train-gameplay.webp",
              "Gameplay capture: timer, control panel, temperature indicators and manual compete for attention."
            ]
          ]
        }
      ],
      [
        "Technical design & implementation",
        [
          "Implemented all gameplay systems in Unity using PlayMaker FSMs, including signal generation, input validation, controls, overheating, timers and difficulty progression.",
          "Built signal-specific state machines to assign and validate command sequences; the SequenceSignalFast FSM is an example of this implementation."
        ],
        {
          "media": [
            [
              "assets/late-train-fsm.png",
              "Original PlayMaker FSM — SequenceSignalFast: command-sequence logic. Click to inspect the full screenshot."
            ]
          ]
        }
      ],
      [
        "Playtesting & iteration",
        [
          "Tested the initial prototype with a class of 30 participants, identifying insufficient audiovisual pressure as a weakness in the intended experience.",
          "Increased the intensity and frequency of distracting feedback and refined its timing.",
          "Validated the intended sense of chaos and pressure in the final playtest through qualitative observation."
        ],
        {
          "diagram": {
            "label": "PLAYTEST-DRIVEN ITERATION",
            "after": [
              "Insufficient pressure",
              "More intense feedback & refined timing",
              "Intended chaos observed"
            ],
            "note": "Qualitative validation, not a measured improvement percentage."
          }
        }
      ],
      [
        "Results",
        [
          "Delivered a complete playable prototype in one month with full gameplay implementation ownership, while the other team member handled visuals and co-designed the manual."
        ],
        {}
      ]
    ],
    "video": "assets/late-train-gameplay.mp4",
    "videoPoster": "assets/late-train-gameplay.webp",
    "videoNotice": "Contains flashing red and green lights and loud sounds."
  },
  {
    "id": "day-i-lost-you",
    "links": [
      [
        "PLAY ON ITCH.IO",
        "https://cinfa.itch.io/the-day-i-lost-you"
      ]
    ],
    "title": "The Day I Lost You",
    "category": "Video games",
    "type": "Global Game Jam 2022",
    "role": "Game Designer & Technical Game Designer",
    "status": "Published prototype",
    "symbol": "DL / 03",
    "tint": "#655e4c",
    "image": "assets/day-mirror.webp",
    "skills": [
      "Gameplay",
      "Technical",
      "Puzzle",
      "Narrative",
      "Level Design"
    ],
    "summary": "A 48-hour narrative puzzle game exploring dementia through two mirrored environments and complementary character abilities.",
    "facts": [
      [
        "Development",
        "48 hours"
      ],
      [
        "Team",
        "4 people"
      ],
      [
        "Designers implementing",
        "2"
      ],
      [
        "Engine",
        "Unity"
      ],
      [
        "Platform",
        "itch.io"
      ]
    ],
    "sections": [
      [
        "Narrative & puzzle design",
        [
          "Designed the narrative around memory loss and co-designed environmental puzzles with the other designer, exploiting complementary abilities of an elderly man and his younger self.",
          "Co-implemented puzzles directly in Unity, taking responsibility for most interaction implementation while the artist assembled the environments."
        ],
        {
          "diagram": {
            "label": "COMPLEMENTARY ABILITIES",
            "after": [
              "Elder: manipulate environment",
              "Child: access memories",
              "Shared progress"
            ],
            "note": "Synchronized movement links two asymmetric environments."
          },
          "media": [
            [
              "assets/day-mirror.webp",
              "Original gameplay: the mirrored environment and character interaction."
            ],
            [
              "assets/day-object.webp",
              "An environmental object acts as a memory-related puzzle element."
            ],
            [
              "assets/day-recovered.webp",
              "A recovered memory is revealed through an environmental interaction."
            ]
          ]
        }
      ],
      [
        "Technical design & implementation",
        [
          "Defined the interaction tool requirements with the programmer, enabling designers to configure object actions directly in Unity.",
          "Designed a mirrored-object workflow: Create Mirrored Copy generates a linked counterpart in the opposite room. Objects share linked positions but can use different models and interaction behaviours.",
          "Implemented the majority of interactions using configurable components, including pickable objects and environmental actions.",
          "Enabled parallel work: designers implemented gameplay while the programmer handled the tool, saving and scene transitions."
        ],
        {
          "diagram": {
            "label": "MIRRORED OBJECT SYSTEM / CONCEPTUAL",
            "after": [
              "Pickable object (old man)",
              "Linked position & interactions",
              "Mirrored counterpart (child)"
            ],
            "note": "Different visual models can represent linked objects in the two rooms."
          },
          "media": [
            [
              "assets/day-mirrored-tool.png",
              "Original Unity Inspector: Pickable and Mirror Transform components, including Create Mirrored Copy."
            ],
            [
              "assets/day-memory-photo.webp",
              "Example of a contextual dialogue triggered by an object interaction."
            ]
          ]
        }
      ],
      [
        "Playtesting & results",
        [
          "Tested with participants from other Game Jam teams and identified puzzles that needed clearer interaction feedback.",
          "Refined feedback to improve puzzle readability. The custom tool was essential to implementing the playable experience within 48 hours.",
          "Published the completed game on itch.io."
        ],
        {}
      ]
    ]
  },
  {
    "id": "howtolaugh",
    "links": [
      [
        "DOWNLOAD PRINT & PLAY",
        "https://sailortime84.itch.io/how-to-laugh"
      ]
    ],
    "title": "howToLaugh",
    "category": "Tabletop",
    "type": "Global Game Jam 2024",
    "role": "Game Designer",
    "status": "Published / Print & Play",
    "symbol": "HL / 04",
    "tint": "#756b87",
    "image": "assets/howtolaugh.webp",
    "skills": [
      "Gameplay",
      "Systems",
      "Prototyping"
    ],
    "summary": "A social print-and-play card game that uses open-ended rules and illustrated prompts to generate humour between players.",
    "facts": [
      [
        "Development",
        "48 hours"
      ],
      [
        "Team",
        "8 people"
      ],
      [
        "Game modes",
        "3"
      ],
      [
        "Shared card sets",
        "1"
      ],
      [
        "Playtest participants",
        "~40"
      ],
      [
        "Format",
        "Print & Play"
      ]
    ],
    "sections": [
      [
        "Game & rule design",
        [
          "Co-designed all three game modes with the team using one shared card set, accommodating different group sizes and play styles.",
          "Co-designed scoring and flexible victory conditions, prioritising social interaction and improvisation over competitive performance.",
          "Created card content through wikiHow research and spontaneous situations experienced during the Game Jam."
        ],
        {}
      ],
      [
        "Rapid prototyping & iteration",
        [
          "Refined initially unsuccessful rules through repeated internal playtests, introducing and discarding mechanics between rounds.",
          "Developed and tested all three game modes within the same 48-hour jam using shared components."
        ],
        {
          "diagram": {
            "label": "RAPID RULE ITERATION",
            "after": [
              "Propose rule",
              "Play round",
              "Evaluate",
              "Keep / discard",
              "Prototype another mode"
            ],
            "note": "Approximately ten rounds per exploration."
          }
        }
      ],
      [
        "Emergent humour",
        [
          "Find the Tutorial uses deduction and voting for 3–6 players; Wiki Around the Fire builds collaborative tutorials for 3–6 players; Memory Laugh uses paired illustrated prompts for 1–3 players.",
          "Designed open-ended rules to encourage players to interpret prompts, improvise and create their own variations."
        ],
        {
          "media": [
            [
              "assets/how-card-original.webp",
              "Original How card: a tutorial topic that prompts improvisation."
            ],
            [
              "assets/what-card-original.webp",
              "Original What card: an illustrated prompt that can be interpreted in different ways."
            ]
          ]
        }
      ],
      [
        "Playtesting & results",
        [
          "Playtested with approximately 40 participants during the jam; observed consistent laughter and spontaneous social interactions, matching the intended experience.",
          "Published the final Print & Play game on itch.io."
        ],
        {}
      ]
    ]
  },
  {
    "id": "can-i-have-some-more",
    "title": "Can I Have Some More?",
    "category": "Video games",
    "type": "Academic / Solo prototype",
    "role": "Game Designer & Technical Game Designer",
    "status": "Prototype",
    "symbol": "CM / 05",
    "tint": "#486c55",
    "image": "assets/monster-mobile.webp",
    "portrait": true,
    "skills": [
      "Gameplay",
      "Systems",
      "Technical",
      "Applied"
    ],
    "summary": "A mobile pet-care prototype that gradually transforms a familiar casual experience into a disturbing metaphor for addiction.",
    "facts": [
      [
        "Development",
        "1 month"
      ],
      [
        "Team",
        "Solo"
      ],
      [
        "Interconnected needs",
        "3"
      ],
      [
        "Playtest participants",
        "20"
      ],
      [
        "Tools",
        "Unity / PlayMaker"
      ],
      [
        "Platform",
        "Mobile"
      ]
    ],
    "sections": [
      [
        "Gameplay & systems design",
        [
          "Designed three interconnected needs — cleanliness, hunger and affection — collectively determining the creature’s overall mood.",
          "Designed incremental addiction values: special food provides an immediate benefit, but repeated use increases dependency, accelerates hunger and leads to rejection of ordinary food.",
          "Used progression and increasingly demanding interactions to transform an initially comforting pet-care loop into a metaphor for loss of control."
        ],
        {
          "diagram": {
            "label": "INTERCONNECTED NEEDS",
            "after": [
              "Cleanliness + Hunger + Affection",
              "Overall mood"
            ],
            "note": "A parallel incremental addiction system changes the creature’s behaviour over time."
          },
          "media": [
            [
              "assets/monster-special-food.webp",
              "Original special-food icon: a visually distinctive alternative to regular food."
            ]
          ]
        }
      ],
      [
        "Technical design & implementation",
        [
          "Independently designed and implemented all gameplay systems in Unity using PlayMaker, including statistics, interactions, degeneration and mobile notifications.",
          "Overcame initial smartphone implementation challenges and delivered a stable, playable mobile build within one month."
        ],
        {
          "media": [
            [
              "assets/monster-mobile.webp",
              "Original mobile mockup: the initial virtual-pet caregiving interface."
            ],
            [
              "assets/monster-distress.webp",
              "Original creature artwork showing distress and deteriorating hygiene."
            ]
          ]
        }
      ],
      [
        "Playtesting & iteration",
        [
          "Tested with 20 classmates and identified overly rapid degeneration as a barrier to understanding the game’s message.",
          "Reduced early pressure and rebalanced degeneration rates to allow a more gradual emotional transition."
        ],
        {
          "diagram": {
            "label": "BALANCING FOR NARRATIVE",
            "after": [
              "Rapid degeneration obscures message",
              "Rebalance degeneration",
              "More gradual transition"
            ]
          }
        }
      ],
      [
        "Results",
        [
          "Delivered a functional solo mobile prototype in one month, demonstrating how interconnected systems, balancing and feedback can communicate a narrative theme."
        ],
        {}
      ]
    ]
  },
  {
    "id": "escape4change",
    "title": "Escape4Change",
    "image": "assets/e4-cover.webp",
    "role": "Game Designer",
    "category": "Applied design",
    "type": "Professional experience",
    "status": "2024–2026",
    "symbol": "E4 / 06",
    "tint": "#54784a",
    "skills": [
      "Applied",
      "Puzzle",
      "UX",
      "Leadership",
      "Prototyping"
    ],
    "summary": "15 professional projects, from educational escape experiences to digital games.",
    "facts": [
      [
        "Projects",
        "15"
      ],
      [
        "Experience",
        "Approx. 2 years"
      ],
      [
        "Promotion",
        "After 6 months"
      ]
    ],
    "sections": [
      [
        "Professional growth",
        [
          "Promoted from intern to Game Designer after six months, taking full design ownership of individual client projects.",
          "Contributed to 15 applied game design projects over approximately two years, both independently and within design teams."
        ]
      ],
      [
        "Design methodology",
        [
          "Researched educational topics and target audiences, adapting established mechanics into puzzles and interactive experiences.",
          "Presented design decisions to clients and stakeholders outside the game industry."
        ],
        {
          "diagram": {
            "label": "CLIENT BRIEF TO EXPERIENCE",
            "after": [
              "Brief & constraints",
              "Research audience",
              "Design mechanics",
              "Present to client",
              "Prototype",
              "Playtest & deliver"
            ]
          }
        }
      ],
      [
        "Cross-disciplinary collaboration",
        [
          "Collaborated with artists, set designers, designers and programmers across physical and digital productions.",
          "Created paper prototypes and organised internal and external playtests with schools and project partners."
        ]
      ],
      [
        "Selected work",
        [
          "Selected design-stage examples: EcoAgeing mobile wireframes and a physical communication device designed for Xkè."
        ],
        {
          "media": [
            [
              "assets/eco-quiz.webp",
              "EcoAgeing — quiz screen wireframe (GDD, p. 13)."
            ],
            [
              "assets/xke-telegraph.webp",
              "Xkè — telegraph interaction mockup (Room A GDD, p. 12)."
            ]
          ],
          "related": [
            "ecoageing",
            "xke"
          ]
        }
      ]
    ],
    "links": [
      [
        "COMPANY WEBSITE",
        "https://escape4change.com/"
      ]
    ]
  },
  {
    "id": "ecoageing",
    "title": "EcoAgeing",
    "image": "assets/eco-cover.webp",
    "role": "Game Designer & UX Designer",
    "category": "Applied design",
    "type": "European educational project",
    "status": "Professional project",
    "symbol": "EA / 07",
    "tint": "#54784a",
    "skills": [
      "Applied",
      "Systems",
      "UX"
    ],
    "summary": "An educational mobile application designed to encourage sustainable habits among older adults through accessible interactions and gamification.",
    "facts": [
      [
        "Development",
        "6 months"
      ],
      [
        "Target",
        "Older adults (60–75)"
      ],
      [
        "Functional design",
        "Full ownership"
      ],
      [
        "Tools",
        "Figma / Canva / Google Sheets"
      ],
      [
        "Platform",
        "Google Play"
      ]
    ],
    "sections": [
      [
        "Game design & gamification",
        [
          "Owned the entire functional design, defining the app’s features, user flows and gamification systems.",
          "Designed and balanced scoring, leaderboards, multipliers and reward values using Google Sheets; daily activity and streaks influence rewards and ranking.",
          "Adapted quiz and learning guidelines into mobile activities, using category-based badges and an initial competency assessment. Completion time does not affect rewards."
        ],
        {
          "diagram": {
            "label": "CONSISTENCY-BASED ENGAGEMENT",
            "after": [
              "Daily activity",
              "Maintain streak",
              "Earn multipliers",
              "Improve ranking"
            ],
            "note": "Inactivity reduces points and bonuses."
          },
          "media": [
            [
              "assets/eco-rewards.webp",
              "Quiz completion and reward feedback (GDD, p. 16)."
            ],
            [
              "assets/eco-badges.webp",
              "Category-based badge progression (GDD, p. 19)."
            ]
          ]
        }
      ],
      [
        "UX & accessibility",
        [
          "Designed all wireframes and user flows using Figma and Canva.",
          "Adapted the interface for older adults with larger elements, clear buttons and straightforward navigation, avoiding gesture-dependent controls and intrusive pop-ups.",
          "Used target-audience feedback to refine leaderboard navigation and multiplier comprehension."
        ],
        {
          "media": [
            [
              "assets/eco-home.webp",
              "Daily quiz available — original home-screen wireframe (GDD, p. 8)."
            ],
            [
              "assets/eco-quiz.webp",
              "Quiz interaction — original wireframe (GDD, p. 13)."
            ],
            [
              "assets/eco-profile.webp",
              "Progress summary and leaderboard entry (GDD, p. 17)."
            ],
            [
              "assets/eco-leaderboard.webp",
              "Ranking interface with the player’s own position highlighted (GDD, p. 18)."
            ]
          ]
        }
      ],
      [
        "Development & quality assurance",
        [
          "Provided detailed design documentation to an external programming team, translating functional and UX requirements into implementable specifications.",
          "Tested every new build and provided targeted feedback on functionality, usability and alignment with the design throughout the six-month cycle."
        ],
        {}
      ],
      [
        "Results",
        [
          "Delivered a mobile application available on Google Play, with full design ownership from initial wireframes through build review.",
          "The visuals shown are original design-stage wireframes; no quantified learning or retention outcomes are claimed."
        ],
        {}
      ]
    ],
    "links": [
      [
        "VIEW ON GOOGLE PLAY",
        "https://play.google.com/store/apps/details?id=com.ecoaging&hl=it"
      ],
      [
        "EUROPEAN PROJECT",
        "https://www.compass4you.eu/index.php/en/component/content/article/201-projects-ecoageing?catid=2"
      ]
    ]
  },
  {
    "id": "xke",
    "title": "Xkè — Escape Experiences",
    "image": "assets/xke-cover.webp",
    "role": "Game Designer & Puzzle Designer",
    "category": "Applied design",
    "type": "Educational escape rooms & boxes",
    "status": "Professional project",
    "symbol": "XK / 08",
    "tint": "#54784a",
    "skills": [
      "Applied",
      "Puzzle",
      "Prototyping",
      "Leadership"
    ],
    "summary": "Four educational escape experiences translating complex environmental topics into physical gameplay for middle and high school students.",
    "facts": [
      [
        "Production",
        "8 months"
      ],
      [
        "Experiences",
        "4"
      ],
      [
        "Puzzles designed",
        "16"
      ],
      [
        "Format",
        "2 rooms / 2 boxes"
      ],
      [
        "Audience",
        "Middle & high school"
      ],
      [
        "Reach",
        "Hundreds of students"
      ]
    ],
    "sections": [
      [
        "Game & puzzle design",
        [
          "Owned the design of all four escape experiences, creating 16 puzzles and defining narrative, gameplay and interactive materials.",
          "Researched educational topics and adapted familiar game mechanics to communicate complex environmental concepts to younger audiences."
        ],
        {}
      ],
      [
        "Prototyping & iteration",
        [
          "Created paper prototypes for each experience before physical production, collaborating with artists and scriptwriters.",
          "Refined puzzle types, instructions and materials after playtests revealed comprehension issues."
        ],
        {
          "diagram": {
            "label": "EDUCATIONAL DESIGN WORKFLOW",
            "after": [
              "Topic research",
              "Familiar mechanics",
              "Paper prototype",
              "Playtest & iterate",
              "Physical production"
            ]
          }
        }
      ],
      [
        "01 / Snow or No Snow?",
        [
          "Designed progression for two separated groups investigating climate change and mountain tourism. Solved puzzles unlock improved communication methods — telegraph, then walkie-talkies — before the groups reunite."
        ],
        {
          "media": [
            [
              "assets/xke-telegraph.webp",
              "Physical telegraph concept: LED feedback, controls and communication (Room A GDD, p. 12)."
            ]
          ]
        }
      ],
      [
        "02 / Waste or Resources?",
        [
          "Designed waste and pollution puzzles, including UV analysis of microplastic contamination across ecosystem dioramas. Simplified an equipment-assembly interaction after its initial complexity proved unsuitable for the audience."
        ],
        {
          "media": [
            [
              "assets/xke-ecosystem.webp",
              "Ecosystem diorama concept: plants, insects and river (Room B GDD, p. 19)."
            ]
          ]
        }
      ],
      [
        "03 / A Crowded Mountain",
        [
          "Designed a physical route-planning puzzle using a board and coloured threads to represent transport choices, capacity and environmental impact, supported by tablet feedback."
        ],
        {
          "media": [
            [
              "assets/xke-transport.webp",
              "Physical route-planning board, early configuration (Box C GDD, p. 14)."
            ],
            [
              "assets/xke-tablet.webp",
              "Tablet interaction concept: transport selection (Box C GDD, p. 7)."
            ]
          ]
        }
      ],
      [
        "04 / An Avoidable Disaster?",
        [
          "Designed interactions combining physical materials and tablet feedback to explain hydrogeological risk, including a domino-style terrain model and simulated surveying tools."
        ],
        {
          "media": [
            [
              "assets/xke-landslide.webp",
              "Tablet mockup of the domino-style terrain simulation (Box D GDD, p. 7)."
            ],
            [
              "assets/xke-georadar.webp",
              "Tablet mockup introducing a georadar (Box D GDD, p. 15)."
            ]
          ]
        }
      ],
      [
        "Results",
        [
          "Delivered four experiences over eight months, currently playable at Xkè’s educational laboratories in Turin and used by hundreds of students.",
          "The visuals are selected design-stage mockups, not complete puzzle solutions."
        ],
        {}
      ]
    ]
  },
  {
    "id": "il-clima-cambia",
    "title": "The Mountain in Our Hands",
    "image": "assets/mountain-cover.png",
    "role": "Lead Game Designer & Project Manager",
    "category": "Applied design",
    "type": "Bob’s Cult Studio / Client project",
    "status": "Delivered",
    "symbol": "MH / 09",
    "tint": "#54784a",
    "skills": [
      "Applied",
      "Puzzle",
      "Leadership"
    ],
    "summary": "A fully analogue educational escape box exploring global warming and its consequences for Alpine environments.",
    "facts": [
      [
        "Production",
        "2 months"
      ],
      [
        "Puzzles designed",
        "4"
      ],
      [
        "Game design",
        "Full ownership"
      ],
      [
        "Format",
        "Fully analogue"
      ],
      [
        "Gameplay",
        "60 min + debrief"
      ],
      [
        "Status",
        "Delivered / in use"
      ]
    ],
    "sections": [
      [
        "Game & puzzle design",
        [
          "Owned the complete game design, translating client requirements into four puzzles with narrative, mechanics and interactive materials.",
          "Designed an analogue experience using tactile interactions, magnets, wood and simple components to meet budget and construction constraints.",
          "Structured the experience around environmental changes, causes, practical solutions and a closing debrief."
        ],
        {
          "diagram": {
            "label": "EXPERIENCE ARC",
            "after": [
              "Observe change",
              "Identify causes",
              "Explore solutions",
              "Choose an action",
              "Debrief"
            ]
          }
        }
      ],
      [
        "Production & collaboration",
        [
          "Managed the design process within a strict two-month deadline, collaborating with a Bob’s Cult Studio artist and a scriptwriter.",
          "Moved completed puzzle designs directly into art production while developing the next puzzle, allowing design and art work to proceed in parallel.",
          "Coordinated graphic asset production through HacknPlan and reviewed its alignment with the game design."
        ],
        {
          "diagram": {
            "label": "PARALLEL DESIGN & ART WORKFLOW",
            "after": [
              "Design puzzle 1",
              "Art starts puzzle 1 / Design puzzle 2",
              "Repeat for remaining puzzles",
              "Delivery"
            ],
            "note": "Conceptual workflow, not a measured production schedule."
          }
        }
      ],
      [
        "Playtesting & results",
        [
          "Identified comprehension issues during playtests and refined puzzles before delivery.",
          "Delivered the escape box within two months; the experience is currently in use.",
          "Received positive client feedback, leading to opportunities for further collaborations."
        ],
        {}
      ]
    ]
  }
];
