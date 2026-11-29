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
    "video": "assets/necrologium-trailer.mp4",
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
    "summary": "A diegetic investigative adventure exploring violence against women through deduction, tactile interaction and interconnected gameplay systems.",
    "facts": [
      [
        "Development",
        "18 months"
      ],
      [
        "Team",
        "10 part-time developers"
      ],
      [
        "Engine",
        "Unity"
      ],
      [
        "Recognition",
        "IVGA 2026 nominee"
      ],
      [
        "Reviews",
        "90% positive (31)"
      ]
    ],
    "note": "Steam review snapshot checked 29 November 2026; 31 user reviews. Rating may change.",
    "sections": [
      [
        "Design vision",
        "Necrologium began with my need to address violence against women in a personal way. I wanted players to feel anger and disgust at the facts they uncovered, while still being driven forward by intrigue and curiosity as the larger mystery became clearer. Inspired by The Room’s tactile interaction and Return of the Obra Dinn’s narrative fascination, I pushed the project toward a fully diegetic investigative experience with very little traditional UI.",
        {
          "media": [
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
        "Reworking the core loop",
        "The initial three-area structure — autopsy, daguerreotype chamber and investigation board — allowed too much trial and error. Players could brute-force the photograph step without truly reasoning through the clues. I introduced the laboratory as a fourth area: players now had to craft reagents and use them to develop the daguerreotype, making random attempts inefficient. The flow became clearer and more meaningful: gather raw evidence, interpret it, process it, then connect it on the board.",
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
        "Cases structure & final-case design",
        "I structured each case by starting from the intended discovery, then reverse-engineering the clues needed to reach it. Simpler cases introduced tools and mechanics; later ones recombined familiar elements in more demanding ways. This logic also shaped the narrative network connecting victims, perpetrators and the red-haired girl. For the finale, I designed a dependency structure where multiple previous threads and tarot-linked clues converged into the final revelation.",
        {
          "media": [
            [
              "assets/necrologium-cases.webp",
              "High-level relationship map used to reason about the sequence of cases and the victim / murderer chain."
            ],
            [
              "assets/necrologium-finalcase.webp",
              "Final-case design diagram connecting characters, clue objects, tarot outcomes and the final mask reveal."
            ]
          ]
        }
      ],
      [
        "Diegetic UX & onboarding",
        "In Necrologium, failure should never come from not understanding the interface. There is no losing condition and interactions are introduced one mechanic at a time, allowing players to learn through calm experimentation before the game asks them to combine systems. Playtests revealed that some players struggled to connect laboratory ingredients to causes of death, so we improved the visibility of the potion book and clarified several ingredient descriptions while preserving the diegetic presentation.",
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
        "Puzzle design & progression",
        "I designed cases by identifying which mechanic had to be introduced or expanded, then working backwards from the intended deduction. Clues were distributed across the body, the environment and the wider narrative context. Playtesting validated whether the intended reasoning was intuitive. The core loop stays fresh because the game keeps introducing new variations and the full experience is scoped to around three hours, short enough to avoid exhaustion while still allowing escalation.",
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
          }
        }
      ],
      [
        "Technical design",
        "To let designers implement content without depending on programmers for every change, I designed the requirements for an event-tree-based tool built by our programmers. Through it, we could author dialogue, camera transitions, interactions and scene changes directly. Each gameplay area had dedicated scripts based on our documentation, while the event tree acted as the layer connecting design intent to in-game behaviour.",
        {
          "diagram": {
            "label": "DESIGNER-FACING TOOL / CONCEPTUAL",
            "after": [
              "Designer",
              "Event tree",
              "Gameplay scripts",
              "In-game content"
            ],
            "note": "Supports dialogue, camera, interaction and scene events."
          }
        }
      ],
      [
        "Direction & production",
        "Although I initially described myself as lead designer, in practice I acted as the project director. I coordinated a team of ten part-time developers, all of whom had other full-time jobs, assigned tasks through HacknPlan and linked each task to the relevant GDD section. Weekly calls were used to solve issues and decisions were validated through playtest feedback rather than intuition alone. My hardest production decision was reducing the number of cases to protect team well-being and preserve the pacing of the final three-hour experience.",
        {}
      ],
      [
        "Narrative direction",
        "Two recurring threads guided the overall structure: the red-haired girl and Lilith. They appear only sparingly, but they orient the player through subtle clues and key phrases. Each victim and case reconnects to an original wrongdoing, allowing the game to show multiple forms of violence rather than focusing only on the most obvious ones. For me, interaction matters most when player actions reinforce the emotional and narrative tone of the story.",
        {}
      ],
      [
        "Results & retrospective",
        "Necrologium was developed over a year and a half by a part-time team of ten and became the project that helped turn us into a real independent studio. It was later nominated for Best Italian Debut Game at the Italian Video Game Awards 2026. The project taught me how to manage a team, trust collaborators and prototype earlier instead of over-investing in documentation before testing. My proudest achievement remains the rework of the investigative areas: giving the core loop a stronger, clearer purpose.",
        {}
      ]
    ]
  },
  {
    "id": "late-train",
    "title": "Late Train",
    "category": "Video games",
    "type": "Academic prototype",
    "role": "Game Designer & Technical Designer",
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
    "summary": "An experiment in cognitive overload, intentional friction and emotional design.",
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
        "Tools",
        "Unity / PlayMaker / C#"
      ]
    ],
    "sections": [
      [
        "Design challenge",
        "Created during a workshop on eliciting emotions through gameplay, Late Train was inspired by Keep Talking and Nobody Explodes. The aim was to make players commit simple errors under pressure even when they had enough information to succeed."
      ],
      [
        "Design approach",
        "Players identify railway signals, consult a deliberately cumbersome manual and execute precise command sequences. Similar but distinguishable signals, noisy feedback, red and green flashes and time pressure compete for attention. Using the brakes or accelerator generates heat, adding a cooling task that interrupts the main activity.",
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
        "Technical implementation",
        "I designed and implemented the entire gameplay system in Unity using PlayMaker, with C# scripts called through the visual scripting workflow. This included interactions, levels, signal spawning and command associations, the manual and game timing."
      ],
      [
        "My impact & validation",
        "Playtesters appeared overwhelmed but entertained, matching the workshop’s intended emotional response. The project demonstrates how deliberate friction and competing systems can produce an emotional experience. The gameplay video above shows the implemented systems in action."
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
    "role": "Game Designer & Technical Designer",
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
    "summary": "Complementary abilities, mirrored environments and a custom interaction tool built for a 48-hour production.",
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
        "Design challenge",
        "The game jam theme was duality. We designed a narrative game about memory loss in a mirrored room, with two characters moving in unison and different objects on each side.",
        {
          "media": [
            [
              "assets/day-mirror.webp",
              "Original gameplay: the mirrored environment and character interaction."
            ]
          ]
        }
      ],
      [
        "Level & puzzle design",
        "The child remembers but cannot reach or move certain objects. The elderly man can manipulate the environment but cannot remember. I designed puzzle types through level design, using the asymmetric distribution of objects and complementary abilities to create mutual dependency.",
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
        "Technical design",
        "I designed an interaction tool based on linked objects and event trees. Built by our programmer, it let designers define object categories and configure actions triggered by touching, collecting or interacting with objects. I used it to implement dialogues, movable and collectible objects and puzzle interactions directly in Unity.",
        {
          "diagram": {
            "label": "LINKED OBJECTS / CONCEPTUAL",
            "after": [
              "Player interaction",
              "Object event tree",
              "Linked object / actions",
              "In-engine result"
            ]
          },
          "media": [
            [
              "assets/day-memory-photo.webp",
              "An example of contextual dialogue triggered by an object interaction. The original tool itself is not shown."
            ]
          ]
        }
      ],
      [
        "My impact",
        "The tool allowed us to implement and test level design independently while the programmer focused on saves, environment and bug fixes. We completed a playable prototype within 48 hours and published it on itch.io."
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
    "summary": "A flexible social card game with three modes and one shared set of components.",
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
        "Format",
        "Print & Play"
      ]
    ],
    "sections": [
      [
        "Design challenge",
        "Inspired by the theme Make Me Laugh and the absurdity of wikiHow illustrations, we wanted players to generate humorous situations rather than rely on predefined jokes."
      ],
      [
        "Rapid prototyping",
        "I contributed to the card set and creation of all three modes. Starting with one set of cards, we played together, introduced a new rule each round and kept it if it worked. After around ten rounds, we prototyped another mode using the same components.",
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
        "The cards act as prompts rather than rigid mechanical functions. The flexible rules prioritise improvisation and shared laughter over winning, and encourage players to create custom rules. Three modes support different group sizes and styles of play. Find the Tutorial (3–6 players) uses deduction and voting; Wiki Around the Fire (3–6 players) builds an improvised tutorial collaboratively, one step at a time; Memory Laugh (1–3 players) challenges participants to invent titles from pairs of illustrated cards.",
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
        "My impact",
        "I contributed to card design and iterated game rules through direct playtesting. The final published Print & Play game supports deduction, collaborative storytelling and memory-based improvisation through shared components."
      ]
    ]
  },
  {
    "id": "can-i-have-some-more",
    "title": "Can I Have Some More?",
    "category": "Video games",
    "type": "Academic / Solo prototype",
    "role": "Game Designer & Solo Developer",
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
    "summary": "A casual virtual pet game that uses systemic escalation to explore dependency and loss of control.",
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
        "Design challenge",
        "I wanted to communicate the consequences of substance dependency through a familiar, apparently harmless virtual pet game, rather than explicit explanations. Inspired by We Become What We Behold, I designed the escalation to happen within a short experience."
      ],
      [
        "Systems design",
        "Players feed, clean, groom and pet a small creature. Hunger is its primary mechanical need. Regular food restores little hunger while special food provides a much larger immediate reward. Repeated use causes the creature to reject normal food, demand more special food and lose hunger more quickly.",
        {
          "diagram": {
            "label": "REINFORCING LOOP",
            "after": [
              "Special food",
              "Immediate reward",
              "Dependency",
              "Faster hunger depletion",
              "Growing demand"
            ],
            "note": "Increasing demand encourages further use, progressively undermining control."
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
        "Feedback & emotional design",
        "The creature becomes unhappy as its condition deteriorates. Intrusive mobile notifications extend the pressure outside the active game session. The resulting loss of control is a gameplay metaphor for addiction, not a clinical simulation.",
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
        "Technical implementation",
        "I independently designed and developed the complete prototype in one month using Unity and PlayMaker, including interactions, statistics, behavioural logic, balancing, progression and feedback."
      ],
      [
        "Playtesting & impact",
        "Players were disturbed by the creature’s unhappiness after its initial euphoria. This qualitative observation aligned with my intended emotional response. The project demonstrates my ability to translate a social theme into a playable system and implement it independently."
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
        "I joined as an Intern Game Designer supporting lead designers. After six months I was promoted to Game Designer, taking full design ownership of individual client projects. Over approximately two years I contributed to 15 projects, both as sole designer and within design teams."
      ],
      [
        "Design methodology",
        "I researched the subject, identified its key learning concepts and studied the target audience. I adapted established mechanics into puzzles and interactive experiences, then explained my design decisions to clients and stakeholders outside the game industry.",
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
        "I worked with artists, set designers, other designers and programmers on physical and digital projects. I developed paper prototypes when needed and organised internal playtests and external sessions with schools and project partners, including European projects."
      ],
      [
        "Selected work",
        "Two examples of my design work: mobile wireframes for EcoAgeing and a physical communication device designed for Xkè. These are original design-stage mockups, not photographs of finished products.",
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
    "role": "Game Designer — Full Design Ownership",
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
    "summary": "Gamification and audience-centred mobile UX for older adults.",
    "facts": [
      [
        "Target",
        "60–75 years"
      ],
      [
        "Platform",
        "Mobile"
      ],
      [
        "Ownership",
        "Full application design"
      ]
    ],
    "sections": [
      [
        "Design challenge",
        "I designed the entire application to raise environmental awareness among older adults. Before designing the interface, I analysed applications used by older people and tested with the target audience. I was responsible for the gameplay systems, user flows and wireframes.",
        {
          "media": [
            [
              "assets/eco-home.webp",
              "Daily quiz available — original home-screen wireframe (GDD, p. 8)."
            ],
            [
              "assets/eco-quiz.webp",
              "Quiz interaction — original wireframe (GDD, p. 13)."
            ]
          ]
        }
      ],
      [
        "Gamification & engagement",
        "Inspired by Duolingo, I designed rewards, streaks and score multipliers to encourage daily participation. Correct answers earn leaves, while missed days reduce the score and can remove bonuses. The loss increases over time, giving consistent participants a way to improve their ranking.",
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
        "Learning design",
        "I adapted quiz and game guidelines supplied by project partners into accessible mobile activities. The design includes an initial competency assessment and learning quizzes; badges evolve based on correct answers in each subject category. Completion time is informational and does not affect rewards."
      ],
      [
        "UX iteration",
        "Playtests identified difficulties with leaderboard navigation and comprehension of multipliers. I looked at media familiar to the target audience and prioritised familiar interaction patterns over contemporary visual conventions. The GDD specifies large, legible text, no overlapping elements or pop-ups, and audio accompanying text. Design should adapt to its audience, not the other way around.",
        {
          "media": [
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
        "My impact",
        "Full application design, audience research, reward systems, mobile learning adaptation, wireframes and usability iteration. The wireframes shown are design documentation, not final app screenshots. No quantified learning or retention outcomes are claimed."
      ]
    ],
    "links": [
      [
        "VIEW ON GOOGLE PLAY",
        "https://play.google.com/store/apps/details?id=com.ecoaging"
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
    "role": "Game Designer — Full Design Ownership",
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
    "summary": "Four educational experiences turning environmental concepts into physical and cooperative puzzles.",
    "facts": [
      [
        "Experiences",
        "4"
      ],
      [
        "Target",
        "11–14 years"
      ],
      [
        "Duration",
        "45 min + debrief"
      ],
      [
        "Format",
        "2 rooms / 2 boxes"
      ]
    ],
    "sections": [
      [
        "Project overview",
        "I was responsible for all four experiences, from concept and client presentations to narrative, puzzles and construction supervision. Each experience tackles a different environmental challenge in mountain ecosystems."
      ],
      [
        "Physical interaction design",
        "I adapted familiar mechanics to educational objectives, designed physical interactions, and built paper prototypes when necessary. I collaborated with set designers to test materials and construction feasibility before production. Difficulty and duration were refined through playtesting.",
        {
          "diagram": {
            "label": "PHYSICAL PRODUCTION PIPELINE",
            "after": [
              "Adapt mechanic",
              "Paper prototype",
              "Physical prototype",
              "Playtest",
              "Refine & construct"
            ]
          }
        }
      ],
      [
        "01 / Neve o non neve?",
        "Two separated groups explore the effects of climate change on mountain tourism. I structured progression so that solving puzzles unlocks increasingly effective communication methods: a telegraph, then walkie-talkies, before the groups reunite. Communication is both a reward and a gameplay mechanic.",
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
        "02 / Rifiuti o risorse?",
        "The experience explores waste, recycling and pollution. In one activity, players use UV analysers to investigate microplastic contamination across physical ecosystem dioramas. Another puzzle originally required assembling equipment for a grappling-hook interaction, but we changed it because the initial complexity was unsuitable for the age group.",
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
        "03 / Una montagna affollata",
        "The escape box explores the impact of uncontrolled mountain tourism. Players use a physical board and coloured threads representing transport options to plan journeys that account for passenger capacity and environmental impact. A tablet supports the activity and provides feedback.",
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
        "04 / Un disastro evitabile?",
        "To explore hydrogeological risk, players combine physical materials and tablet-based interactions. A domino-style model illustrates the role of vegetation in soil stability, while a simulated surveying activity introduces tools such as the georadar. The design turns scientific concepts into observable interactions.",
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
        "My impact",
        "Full design ownership of four experiences: concept, client communication, puzzle design, physical prototyping, cooperative progression, difficulty iteration and construction supervision. All visuals are selected design-stage mockups; full solutions and client documents are not reproduced."
      ]
    ]
  },
  {
    "id": "il-clima-cambia",
    "title": "The Mountain in Our Hands",
    "image": "assets/mountain-cover.png",
    "role": "Game Designer & Project Manager",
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
    "summary": "A fully analogue Alpine escape box, designed around tactile interactions and budget constraints.",
    "facts": [
      [
        "Gameplay",
        "60 min + debrief"
      ],
      [
        "Players",
        "4–6"
      ],
      [
        "Format",
        "Fully analogue"
      ],
      [
        "Status",
        "Delivered"
      ]
    ],
    "sections": [
      [
        "Project overview",
        "Developed by Bob’s Cult Studio for Escape4Change, the experience explores climate change in the Italian-French Alpine region. I owned the entire game design, defined financial aspects and supervised the graphic asset production carried out by our studio. Players first examine changes to their environment, then explore practical solutions and choose an environmental action to discuss during debriefing.",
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
        "Designing within constraints",
        "The client budget ruled out electronics and excessively complex physical mechanisms. I designed a fully analogue experience using magnets, physical manipulation, deduction and simple components.",
        {}
      ],
      [
        "Material-driven design",
        "Wood was chosen as the primary construction material to reinforce the Alpine theme. I designed the physical interactions to feel coherent and satisfying to handle. Graphic components such as cards, maps and bilingual reference material complement the tactile experience.",
        {}
      ],
      [
        "Production management",
        "I defined the financial aspects and organised production through our established HacknPlan workflow, coordinating the creation of graphic assets and ensuring alignment with the game design."
      ],
      [
        "Results & impact",
        "The project was completed and delivered to the project partners, receiving highly positive feedback and leading to further ongoing collaborations."
      ]
    ]
  }
];
