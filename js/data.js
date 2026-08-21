/* ==========================================================================
   data.js — Structured dataset for the Interactive Art Map of India
   Each record follows the schema described in the project brief.
   Historical dates are approximate scholarly consensus; where attribution
   is debated this is flagged explicitly in the text.
   Images are served through Wikimedia Commons' stable Special:FilePath
   redirector with width optimization for rapid loading.
   ========================================================================== */

const WM = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=800`;

const artLocations = [
  {
    id: "ajanta",
    name: "Ajanta Caves",
    state: "Maharashtra",
    region: "West India",
    latitude: 20.5519,
    longitude: 75.7033,
    period: "c. 2nd century BCE – 6th century CE",
    periodCategory: "ancient",
    artTypes: ["Painting", "Buddhist Art", "Architecture", "Sculpture"],
    tradition: "Buddhist Rock-Cut Cave Art",
    description: "Thirty rock-cut Buddhist caves carved into a horseshoe-shaped cliff, famous for their narrative murals.",
    historicalContext: [
      "Excavated in two main phases — the earlier Hinayana caves of the 2nd century BCE and a second, more prolific phase under the patronage of the Vakataka dynasty in the 5th century CE — Ajanta was carved directly into a basalt cliff above the Waghora river.",
      "The site was abandoned and gradually forgotten after the 6th century CE, protected from later damage by the surrounding forest, until it was rediscovered by a British hunting party in 1819."
    ],
    artisticFeatures: [
      "Fresco-secco murals painted on a dry lime-plaster ground",
      "Elaborate narrative cycles depicting the Jataka tales (stories of the Buddha's previous lives)",
      "Chaitya (prayer hall) and vihara (monastery) cave types",
      "Sculpted Buddha images integrated with painted surfaces"
    ],
    importantWorks: [
      "Cave 1 — Padmapani and Vajrapani murals",
      "Cave 17 — extensive Jataka narrative paintings",
      "Cave 26 — the great chaitya hall with a monumental Buddha relief",
      "Cave 19 — facade sculpture and stupa"
    ],
    culturalSignificance: "Ajanta is regarded as the foundational reference point for early Indian painting; its compositional and iconographic vocabulary influenced Buddhist art across Asia. It was inscribed as a UNESCO World Heritage Site in 1983.",
    images: [
      { url: WM("Ajanta_Caves_04.jpg"), alt: "Rock-cut facade of the Ajanta Caves", caption: "The horseshoe-shaped cliff face of Ajanta.", source: "Wikimedia Commons" },
      { url: WM("Padmapani.jpg"), alt: "Padmapani mural, Cave 1, Ajanta", caption: "The celebrated Padmapani (Bodhisattva) mural, Cave 1.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "ellora",
    name: "Ellora Caves",
    state: "Maharashtra",
    region: "West India",
    latitude: 20.0258,
    longitude: 75.1780,
    period: "c. 6th – 10th century CE",
    periodCategory: "early-medieval",
    artTypes: ["Sculpture", "Architecture", "Buddhist Art", "Temple Art"],
    tradition: "Rock-Cut Buddhist, Hindu and Jain Architecture",
    description: "A complex of 34 rock-cut monasteries and temples representing Buddhist, Hindu, and Jain traditions side by side.",
    historicalContext: [
      "Excavated over roughly four centuries under successive dynasties including the Kalachuris, Chalukyas, and Rashtrakutas, Ellora demonstrates the peaceful coexistence of three religious traditions at a single site.",
      "Its most ambitious monument, the Kailasa temple, was carved top-down from a single basalt outcrop rather than built up from a foundation, an engineering feat generally dated to the reign of the Rashtrakuta king Krishna I in the 8th century CE."
    ],
    artisticFeatures: [
      "Monolithic rock-cut temple architecture",
      "Large-scale narrative relief sculpture",
      "Integration of freestanding sculptural forms within excavated space",
      "Multi-religious iconographic programs"
    ],
    importantWorks: [
      "Kailasa Temple (Cave 16) — the largest monolithic rock-cut structure in the world",
      "Cave 10 — the Vishvakarma chaitya hall",
      "Indra Sabha (Cave 32) — Jain cave temple",
      "Dashavatara Cave (Cave 15)"
    ],
    culturalSignificance: "Ellora is celebrated as a monument to religious pluralism and is a UNESCO World Heritage Site. The Kailasa temple in particular is studied as a landmark of pre-modern engineering and rock-cut craftsmanship.",
    images: [
      { url: WM("Kailash_Temple_at_Ellora.jpg"), alt: "Kailasa Temple at Ellora", caption: "The monolithic Kailasa Temple, carved from a single basalt cliff.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "khajuraho",
    name: "Khajuraho",
    state: "Madhya Pradesh",
    region: "Central India",
    latitude: 24.8318,
    longitude: 79.9199,
    period: "c. 950 – 1050 CE",
    periodCategory: "medieval",
    artTypes: ["Temple Art", "Sculpture", "Architecture"],
    tradition: "Chandela Temple Sculpture",
    description: "A group of Hindu and Jain temples renowned for their intricate figural sculpture, built under the Chandela dynasty.",
    historicalContext: [
      "Built largely during the rule of the Chandela dynasty, Khajuraho once contained around 85 temples, of which roughly 25 survive, dedicated to both Hindu deities and the Jain tirthankaras.",
      "The temples combine soaring shikhara towers with dense bands of sculpture covering nearly every external surface, ranging from divine and courtly figures to scenes of everyday life."
    ],
    artisticFeatures: [
      "Nagara-style shikhara (curvilinear tower) architecture",
      "Continuous horizontal bands of figural relief sculpture",
      "Precise anatomical modelling and dynamic postures",
      "Iconography spanning devotional, courtly, and secular themes"
    ],
    importantWorks: [
      "Kandariya Mahadeva Temple",
      "Lakshmana Temple",
      "Vishvanatha Temple",
      "Parshvanatha Temple (Jain group)"
    ],
    culturalSignificance: "Khajuraho is a UNESCO World Heritage Site and one of the finest surviving examples of North Indian temple sculpture, offering scholars a wide window into medieval religious, social, and artistic life.",
    images: [
      { url: WM("Kandariya_Mahadev_Temple.jpg"), alt: "Kandariya Mahadeva Temple, Khajuraho", caption: "The Kandariya Mahadeva Temple's soaring shikhara and facade.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "sanchi",
    name: "Sanchi",
    state: "Madhya Pradesh",
    region: "Central India",
    latitude: 23.4793,
    longitude: 77.7398,
    period: "c. 3rd century BCE – 12th century CE",
    periodCategory: "ancient",
    artTypes: ["Buddhist Art", "Architecture", "Sculpture"],
    tradition: "Buddhist Stupa Architecture",
    description: "Home to the Great Stupa, among the oldest surviving stone structures in India and a landmark of early Buddhist art.",
    historicalContext: [
      "The Great Stupa was traditionally associated with patronage under the Mauryan emperor Ashoka in the 3rd century BCE, and was subsequently enlarged and embellished, most notably with elaborately carved gateways (toranas) added around the 1st century BCE.",
      "Sanchi remained an active Buddhist site for over a thousand years before falling into disuse, and was formally rediscovered by British officials in 1818."
    ],
    artisticFeatures: [
      "Hemispherical stupa form symbolising the cosmos",
      "Four intricately carved torana gateways",
      "Narrative relief panels depicting Jataka tales and the life of the Buddha (often through aniconic symbols)",
      "Ashokan pillar capitals"
    ],
    importantWorks: [
      "The Great Stupa (Stupa 1)",
      "The four carved toranas of Stupa 1",
      "Ashoka Pillar with lion capital",
      "Stupa 2 and Stupa 3"
    ],
    culturalSignificance: "Sanchi represents the earliest surviving phase of monumental Buddhist art in India and is a UNESCO World Heritage Site, providing crucial evidence for the development of stupa architecture and early narrative relief sculpture.",
    images: [
      { url: WM("Sanchi2.jpg"), alt: "The Great Stupa at Sanchi", caption: "The Great Stupa with its carved gateway (torana).", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "konark",
    name: "Konark",
    state: "Odisha",
    region: "East India",
    latitude: 19.8876,
    longitude: 86.0945,
    period: "c. 13th century CE",
    periodCategory: "medieval",
    artTypes: ["Temple Art", "Sculpture", "Architecture"],
    tradition: "Kalinga Temple Architecture",
    description: "The Sun Temple, conceived as a colossal stone chariot for the sun god Surya, drawn by seven horses on twelve pairs of carved wheels.",
    historicalContext: [
      "Generally dated to the reign of the Eastern Ganga king Narasimhadeva I in the mid-13th century CE, the temple was built in the distinctive Kalinga architectural idiom of coastal Odisha.",
      "Much of the original superstructure has collapsed over time, but the surviving audience hall (jagamohana) and base still preserve an extraordinary density of stone carving."
    ],
    artisticFeatures: [
      "Temple designed as a monumental stone chariot",
      "Twelve pairs of elaborately carved stone wheels functioning as sundials",
      "Extensive relief sculpture including musicians, dancers, and mythological scenes",
      "Kalinga-style deul (tower) and jagamohana (assembly hall) plan"
    ],
    importantWorks: [
      "The carved chariot wheels",
      "The seven sculpted horses at the entrance",
      "Surviving jagamohana (audience hall)",
      "Dancing hall (Natamandapa) reliefs"
    ],
    culturalSignificance: "A UNESCO World Heritage Site, the Konark Sun Temple is considered a high point of Kalinga temple architecture and a major reference for the study of medieval Indian stone carving and astronomical symbolism in temple design.",
    images: [
      { url: WM("Konark_Sun_Temple.jpg"), alt: "Main Jagamohana structure of Konark Sun Temple", caption: "The surviving Jagamohana assembly hall of the Sun Temple.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "puri",
    name: "Puri",
    state: "Odisha",
    region: "East India",
    latitude: 19.8135,
    longitude: 85.8312,
    period: "c. 12th century CE – present",
    periodCategory: "medieval",
    artTypes: ["Temple Art", "Painting", "Textile & Craft", "Performing/Cultural Arts"],
    tradition: "Jagannath Temple Culture & Pattachitra",
    description: "Centre of the Jagannath temple tradition and the birthplace of Pattachitra scroll painting, closely tied to the annual Rath Yatra festival.",
    historicalContext: [
      "The Jagannath Temple, associated with the Ganga dynasty ruler Anantavarman Chodaganga in the 12th century CE, has long served as one of the major pilgrimage and patronage centres of eastern India.",
      "Pattachitra painting developed in the temple's orbit as a devotional craft, traditionally used to depict the deities and mythological narratives on cloth and palm leaf, and continues to be practised by artisan families in the region today."
    ],
    artisticFeatures: [
      "Pattachitra scroll and cloth painting using natural pigments",
      "Flat, stylised figures with bold outlines and dense ornamentation",
      "Kalinga-style temple architecture",
      "Ritual chariot-building for the Rath Yatra"
    ],
    importantWorks: [
      "Jagannath Temple complex",
      "Pattachitra depictions of Jagannath, Balabhadra and Subhadra",
      "Ceremonial temple chariots (rathas)",
      "Palm-leaf manuscript illustrations (Tala Patra Chitra)"
    ],
    culturalSignificance: "Puri exemplifies the close relationship between temple patronage and living craft traditions, and remains one of India's most significant centres of devotional art and festival culture.",
    images: [
      { url: WM("Pattachitra_painting.jpg"), alt: "Traditional Odisha Pattachitra painting", caption: "Detailed Pattachitra cloth scroll artwork depicting Krishna and Gopis.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    region: "East India",
    latitude: 22.5726,
    longitude: 88.3639,
    period: "18th – 20th century CE",
    periodCategory: "colonial",
    artTypes: ["Painting", "Architecture", "Folk Art"],
    tradition: "Bengal School of Art & Colonial-Era Painting",
    description: "The centre of the Bengal Renaissance, home to the Kalighat painting tradition and the early-20th-century Bengal School movement.",
    historicalContext: [
      "As the capital of British India until 1911, Kolkata became a meeting point of colonial institutions, indigenous patronage, and emerging nationalist thought, producing the popular Kalighat pat paintings sold near the Kalighat temple from the 19th century onward.",
      "In the early 20th century, artists associated with the Bengal School, notably Abanindranath Tagore, consciously sought a modern Indian visual language distinct from European academic painting, laying groundwork for Indian modernism."
    ],
    artisticFeatures: [
      "Kalighat pat painting with bold, economical brushwork on paper",
      "Bengal School's synthesis of Mughal, Rajput, and Japanese wash-painting techniques",
      "Colonial-era civic and institutional architecture",
      "Early Indian art-school pedagogy"
    ],
    importantWorks: [
      "Kalighat pat paintings (temple and social-satire subjects)",
      "Abanindranath Tagore's 'Bharat Mata'",
      "Victoria Memorial Hall",
      "Government College of Art & Craft, Calcutta"
    ],
    culturalSignificance: "Kolkata's art movements were pivotal in shaping a self-consciously 'Indian' modern art identity during the colonial period, bridging traditional craft and emerging nationalist aesthetics.",
    images: [
      { url: WM("Victoria_Memorial_Kolkata.jpg"), alt: "Victoria Memorial, Kolkata", caption: "The Victoria Memorial, a landmark of colonial-era Kolkata.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    region: "North India",
    latitude: 26.9124,
    longitude: 75.7873,
    period: "18th century CE – present",
    periodCategory: "early-modern",
    artTypes: ["Painting", "Architecture", "Textile & Craft"],
    tradition: "Rajasthani (Jaipur) Miniature Painting & Craft",
    description: "A planned 18th-century city and major centre of Rajput miniature painting, blue pottery, and textile crafts under Kachhwaha patronage.",
    historicalContext: [
      "Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur was laid out on a grid plan informed by classical Indian planning treatises, and its court actively patronised painters, architects, and craftspeople.",
      "The Jaipur school of miniature painting, part of the broader Rajasthani tradition, developed distinct palette and compositional conventions for court portraiture, religious narrative, and courtly life."
    ],
    artisticFeatures: [
      "Rajasthani miniature painting with flat colour fields and fine linework",
      "Jharokha (projecting window) and jaali (lattice screen) architecture",
      "Blue pottery and block-printed textiles",
      "Symmetrical, grid-based urban planning"
    ],
    importantWorks: [
      "Hawa Mahal (Palace of Winds)",
      "City Palace painting collections",
      "Jantar Mantar observatory",
      "Traditional Jaipur blue pottery"
    ],
    culturalSignificance: "Jaipur remains a living centre of Rajasthani craft traditions and is inscribed as a UNESCO World Heritage City for its urban planning and architecture.",
    images: [
      { url: WM("Hawa_Mahal_2011.jpg"), alt: "Hawa Mahal, Jaipur", caption: "The Hawa Mahal, an icon of Jaipur's courtly architecture.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    region: "North India",
    latitude: 24.5854,
    longitude: 73.7125,
    period: "16th – 19th century CE",
    periodCategory: "medieval",
    artTypes: ["Painting", "Architecture", "Sculpture"],
    tradition: "Mewar School of Miniature Painting",
    description: "Capital of the Mewar kingdom and home to one of the most distinctive schools of Rajput miniature painting.",
    historicalContext: [
      "Founded in 1559 as the new Mewar capital, Udaipur's Sisodia rulers patronised painters who developed the Mewar style, known for its vivid colour, bold compositions, and depictions of court life, hunting scenes, and Krishna devotional themes.",
      "The City Palace complex, expanded over centuries, became both a residence and a repository of Mewar's painted and decorative arts."
    ],
    artisticFeatures: [
      "Mewar miniature painting with saturated colour and flattened perspective",
      "Devotional Krishna-lila (Ragamala and Gita Govinda) illustrated series",
      "Palace architecture combining Rajput and later decorative elements",
      "Miniature portraiture of rulers and court scenes"
    ],
    importantWorks: [
      "City Palace, Udaipur",
      "Illustrated Ragamala manuscript series",
      "Jagdish Temple sculpture",
      "Lake Palace (Jag Niwas)"
    ],
    culturalSignificance: "The Mewar school is one of the most studied Rajput painting traditions, valued for its narrative inventiveness and its role in the broader story of Rajasthani court art.",
    images: [
      { url: WM("Radha_and_Krishna_in_the_boat_of_love_-_Google_Art_Project.jpg"), alt: "Mewar Rajput Miniature Painting", caption: "18th-century Rajput miniature painting of Radha and Krishna.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "delhi",
    name: "Delhi",
    state: "Delhi",
    region: "North India",
    latitude: 28.6139,
    longitude: 77.2090,
    period: "12th – 20th century CE",
    periodCategory: "indo-islamic",
    artTypes: ["Architecture", "Indo-Islamic Art", "Sculpture"],
    tradition: "Indo-Islamic (Sultanate & Mughal) Architecture",
    description: "A layered capital city bearing monuments from the Delhi Sultanate, Mughal Empire, and colonial period side by side.",
    historicalContext: [
      "Successive dynasties from the 12th-century Delhi Sultanate through the Mughal Empire built extensively in and around Delhi, producing an unusually dense concentration of Indo-Islamic architecture spanning several centuries.",
      "The Mughal-era Red Fort and Jama Masjid, both associated with Emperor Shah Jahan in the 17th century, represent the mature expression of Mughal imperial architecture."
    ],
    artisticFeatures: [
      "Indo-Islamic arch-and-dome construction",
      "Red sandstone and white marble inlay work",
      "Charbagh (four-part) garden planning",
      "Calligraphic and geometric surface ornamentation"
    ],
    importantWorks: [
      "Qutb Minar and Qutb complex",
      "Red Fort (Lal Qila)",
      "Humayun's Tomb",
      "Jama Masjid"
    ],
    culturalSignificance: "Delhi's monuments trace the evolution of Indo-Islamic architecture in South Asia and include multiple UNESCO World Heritage Sites, making the city a key reference point for this artistic tradition.",
    images: [
      { url: WM("Red_Fort_in_Delhi_03-2016_img3.jpg"), alt: "Red Fort, Delhi", caption: "The Red Fort, a landmark of Mughal architecture in Delhi.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    region: "North India",
    latitude: 27.1767,
    longitude: 78.0081,
    period: "16th – 17th century CE",
    periodCategory: "indo-islamic",
    artTypes: ["Architecture", "Indo-Islamic Art", "Sculpture"],
    tradition: "Mughal Architecture",
    description: "Imperial Mughal capital and home of the Taj Mahal, the most celebrated monument of Mughal architecture.",
    historicalContext: [
      "Agra served as a principal Mughal capital under Akbar, Jahangir, and Shah Jahan, who commissioned the Taj Mahal in 1632 as a mausoleum for his wife Mumtaz Mahal.",
      "The Taj Mahal synthesises Persian, Central Asian, and Indian architectural elements, and its construction drew craftsmen and materials from across the empire and beyond."
    ],
    artisticFeatures: [
      "White marble construction with pietra dura (stone inlay) ornamentation",
      "Perfect bilateral symmetry and charbagh garden layout",
      "Calligraphic Quranic inscriptions in inlaid black marble",
      "Fusion of Persian, Timurid, and Indian architectural vocabulary"
    ],
    importantWorks: [
      "Taj Mahal",
      "Agra Fort",
      "Itmad-ud-Daulah's Tomb ('Baby Taj')",
      "Fatehpur Sikri (nearby Mughal capital city)"
    ],
    culturalSignificance: "The Taj Mahal is a UNESCO World Heritage Site and among the most widely recognised architectural achievements in the world, representing the zenith of Mughal artistic and engineering ambition.",
    images: [
      { url: WM("Taj_Mahal,_Agra,_India_edit3.jpg"), alt: "The Taj Mahal, Agra", caption: "The Taj Mahal, commissioned by Emperor Shah Jahan.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    region: "North India",
    latitude: 25.3176,
    longitude: 82.9739,
    period: "Ancient – present",
    periodCategory: "ancient",
    artTypes: ["Temple Art", "Textile & Craft", "Performing/Cultural Arts"],
    tradition: "Temple Culture & Banarasi Textile Craft",
    description: "One of the world's oldest continuously inhabited cities, a major centre of Hindu temple culture and the renowned Banarasi silk weaving tradition.",
    historicalContext: [
      "Varanasi (also known as Kashi or Benares) has been a centre of pilgrimage, learning, and craft for millennia, with its ghats and temples rebuilt many times through repeated cycles of patronage and destruction.",
      "The Banarasi silk weaving tradition, historically linked to Mughal-period patronage, developed intricate brocade techniques using gold and silver thread (zari) that remain in active production today."
    ],
    artisticFeatures: [
      "Ghats (riverside steps) and temple clusters along the Ganges",
      "Banarasi brocade weaving with zari (metallic thread) work",
      "Devotional music and classical performance traditions",
      "Temple sculpture in various historical styles"
    ],
    importantWorks: [
      "Kashi Vishwanath Temple",
      "Dashashwamedh and Manikarnika Ghats",
      "Banarasi silk sarees",
      "Ramnagar Fort"
    ],
    culturalSignificance: "Varanasi's continuous role as a spiritual and artisanal centre makes it a living case study in how religious patronage sustains craft traditions across centuries.",
    images: [
      { url: WM("Varanasi_Ganga.jpg"), alt: "Ghats of Varanasi along the Ganges", caption: "Temple-lined ghats along the Ganges at Varanasi.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "mathura",
    name: "Mathura",
    state: "Uttar Pradesh",
    region: "North India",
    latitude: 27.4924,
    longitude: 77.6737,
    period: "c. 2nd century BCE – 5th century CE",
    periodCategory: "ancient",
    artTypes: ["Sculpture", "Buddhist Art", "Temple Art"],
    tradition: "Mathura School of Sculpture",
    description: "A major ancient centre of stone sculpture that produced some of the earliest anthropomorphic images of the Buddha alongside Hindu and Jain imagery.",
    historicalContext: [
      "Flourishing under the Kushan Empire from around the 2nd century BCE onward, Mathura's workshops carved in a warm-toned red sandstone and developed a distinctive robust, sensuous figural style.",
      "Mathura sculpture developed in parallel with, and in creative exchange with, the Gandhara school further northwest, together shaping the earliest visual conventions for representing the Buddha in human form."
    ],
    artisticFeatures: [
      "Carving in local red-spotted sandstone",
      "Robust, volumetric modelling of the human figure",
      "Shared development of Buddha iconography alongside Gandhara",
      "Yakshi and Naga figural traditions predating Buddhist imagery"
    ],
    importantWorks: [
      "Mathura Museum sculpture collection",
      "Early standing Buddha images",
      "Kushan-period Jain tirthankara figures",
      "Yakshi figures from the Mathura region"
    ],
    culturalSignificance: "The Mathura school is one of the two foundational traditions (with Gandhara) for early Buddha imagery and remains central to understanding the emergence of Indian figural sculpture.",
    images: [
      { url: WM("Mathura_Museum_02.jpg"), alt: "Sculpture gallery, Mathura Museum", caption: "Kushan-era sculpture gallery at the Government Museum, Mathura.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    region: "South India",
    latitude: 15.3350,
    longitude: 76.4600,
    period: "c. 14th – 16th century CE",
    periodCategory: "medieval",
    artTypes: ["Architecture", "Sculpture", "Temple Art"],
    tradition: "Vijayanagara Temple Architecture",
    description: "The ruined capital of the Vijayanagara Empire, containing an extraordinary concentration of temple architecture and civic monuments.",
    historicalContext: [
      "Hampi served as the capital of the Vijayanagara Empire from the 14th century until its sack in 1565, and grew into one of the largest and wealthiest cities in the world during its peak.",
      "The site's temples and secular structures reflect a distinctive Vijayanagara style that drew on earlier Deccan traditions while developing its own monumental scale and decorative vocabulary."
    ],
    artisticFeatures: [
      "Massive gopuram (temple gateway tower) construction",
      "Musical pillars and elaborately carved mandapas (pillared halls)",
      "Combination of religious, royal, and civic architecture within one urban plan",
      "Narrative relief sculpture on temple plinths"
    ],
    importantWorks: [
      "Virupaksha Temple",
      "Vittala Temple and its stone chariot",
      "Hazara Rama Temple reliefs",
      "Queen's Bath and Lotus Mahal"
    ],
    culturalSignificance: "A UNESCO World Heritage Site, Hampi provides an unusually complete picture of a pre-modern South Indian imperial capital, spanning religious, civic, and courtly art in one location.",
    images: [
      { url: WM("Virupaksha_Temple_Hampi.jpg"), alt: "Virupaksha Temple Gopuram, Hampi", caption: "The soaring entrance gopuram of the active Virupaksha Temple.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "thanjavur",
    name: "Thanjavur",
    state: "Tamil Nadu",
    region: "South India",
    latitude: 10.7870,
    longitude: 79.1378,
    period: "c. 10th – 11th century CE",
    periodCategory: "medieval",
    artTypes: ["Sculpture", "Temple Art", "Painting", "Architecture"],
    tradition: "Chola Bronze Sculpture & Temple Architecture",
    description: "Capital of the Chola Empire, celebrated for its monumental Brihadeeswarar Temple and the tradition of Chola bronze casting.",
    historicalContext: [
      "Built by the Chola king Rajaraja I around 1010 CE, the Brihadeeswarar Temple was among the tallest structures of its time and marked a peak of Dravidian temple architecture.",
      "The Chola period is equally renowned for its bronze sculpture, cast using the lost-wax (cire perdue) method, which produced some of the most technically and aesthetically refined metal images in Indian art history."
    ],
    artisticFeatures: [
      "Dravidian vimana (temple tower) architecture",
      "Lost-wax cast bronze sculpture",
      "Fresco painting programs within temple interiors",
      "Iconographically precise depictions of Hindu deities, notably Nataraja"
    ],
    importantWorks: [
      "Brihadeeswarar Temple",
      "Chola bronze Nataraja images",
      "Rajarajeswaram temple murals",
      "Thanjavur-style gilded painting (later Maratha-period tradition)"
    ],
    culturalSignificance: "Chola bronzes and the Brihadeeswarar Temple are considered among the highest achievements of South Indian art; the temple is a UNESCO World Heritage Site as part of the 'Great Living Chola Temples' group.",
    images: [
      { url: WM("Shiva_Nataraja,_AK-MAK-189.jpg"), alt: "Chola Bronze Nataraja", caption: "10th-century Chola bronze sculpture of Nataraja (Shiva as Lord of Dance).", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "madurai",
    name: "Madurai",
    state: "Tamil Nadu",
    region: "South India",
    latitude: 9.9252,
    longitude: 78.1198,
    period: "c. 12th – 17th century CE",
    periodCategory: "medieval",
    artTypes: ["Temple Art", "Sculpture", "Architecture"],
    tradition: "Dravidian Temple Architecture",
    description: "Home to the Meenakshi Amman Temple, famed for its towering, densely sculpted gopurams.",
    historicalContext: [
      "Although Madurai has been a temple city since antiquity, the Meenakshi Temple's present form is largely the result of extensive rebuilding under the Nayaka rulers in the 16th and 17th centuries.",
      "The temple's fourteen gopurams, covered edge to edge in painted stucco sculpture, represent the mature Dravidian temple style at its most elaborate."
    ],
    artisticFeatures: [
      "Multiple towering, sculpture-covered gopurams",
      "Thousand-pillared hall architecture",
      "Painted stucco figural work",
      "Integrated temple-tank (teppakulam) planning"
    ],
    importantWorks: [
      "Meenakshi Amman Temple",
      "Thousand Pillar Hall",
      "Golden Lotus Tank",
      "Nayaka-period gopuram sculpture"
    ],
    culturalSignificance: "Madurai's temple complex is a defining example of Dravidian architecture's later, more ornate phase and remains a major living centre of Tamil religious and artistic practice.",
    images: [
      { url: WM("Meenakshi_Temple_Tower.jpg"), alt: "Gopuram of the Meenakshi Amman Temple", caption: "One of the colourful sculpted gopurams of Meenakshi Temple.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "mahabalipuram",
    name: "Mahabalipuram",
    state: "Tamil Nadu",
    region: "South India",
    latitude: 12.6208,
    longitude: 80.1982,
    period: "c. 7th – 8th century CE",
    periodCategory: "early-medieval",
    artTypes: ["Sculpture", "Architecture", "Temple Art"],
    tradition: "Pallava Rock-Cut Architecture",
    description: "A port city of the Pallava dynasty famed for its rock-cut rathas (chariot-shaped shrines), cave temples, and the monumental Shore Temple.",
    historicalContext: [
      "Developed chiefly under the Pallava rulers Mahendravarman I and Narasimhavarman I in the 7th century CE, Mahabalipuram served as both a temple site and an active trading port.",
      "The site is notable for experimenting with distinct architectural formats within a small area — monolithic rathas, excavated cave temples, and free-standing structural temples — making it a valuable record of Pallava architectural evolution."
    ],
    artisticFeatures: [
      "Monolithic ratha (chariot-form) shrines carved from single boulders",
      "Rock-cut mandapas with narrative relief panels",
      "Early structural (built, not excavated) Dravidian temple form",
      "Large open-air relief carving"
    ],
    importantWorks: [
      "Pancha Rathas (Five Rathas)",
      "Shore Temple",
      "Arjuna's Penance (Descent of the Ganges) relief",
      "Krishna's Butterball and cave mandapas"
    ],
    culturalSignificance: "A UNESCO World Heritage Site, Mahabalipuram documents the formative stage of Dravidian temple architecture and is a key reference for the transition from rock-cut to structural temple building.",
    images: [
      { url: WM("Shore_Temple_Mahabalipuram.jpg"), alt: "Shore Temple, Mahabalipuram", caption: "The Shore Temple overlooking the Bay of Bengal.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "kochi",
    name: "Kochi",
    state: "Kerala",
    region: "South India",
    latitude: 9.9312,
    longitude: 76.2673,
    period: "15th century CE – present",
    periodCategory: "early-modern",
    artTypes: ["Painting", "Performing/Cultural Arts", "Architecture", "Folk Art"],
    tradition: "Kerala Mural Painting & Performing Arts",
    description: "A historic trading port shaped by Arab, Chinese, Portuguese, and Dutch contact, and home to Kerala's mural painting and classical performance traditions.",
    historicalContext: [
      "Kochi's long history as a spice-trade port brought successive waves of external contact, visible today in structures such as the Chinese fishing nets and colonial-era churches and warehouses.",
      "Alongside this cosmopolitan history, Kerala developed its own distinctive temple mural painting tradition and performance forms such as Kathakali, which combine elaborate costume, makeup, and codified gesture."
    ],
    artisticFeatures: [
      "Kerala mural painting using natural pigments on temple walls",
      "Kathakali costume, makeup, and gestural vocabulary",
      "Chinese-influenced cantilevered fishing nets",
      "Colonial-era Indo-European architecture (Dutch, Portuguese)"
    ],
    importantWorks: [
      "Mattancherry Palace murals",
      "Kathakali performance tradition",
      "Chinese fishing nets, Fort Kochi",
      "Paradesi Synagogue and colonial churches"
    ],
    culturalSignificance: "Kochi illustrates how coastal trade routes shaped a uniquely layered artistic culture, combining indigenous Kerala traditions with centuries of external cultural exchange.",
    images: [
      { url: WM("Chinese_fishing_nets,_Kochi.jpg"), alt: "Chinese fishing nets at Fort Kochi", caption: "The iconic Chinese fishing nets of Fort Kochi.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    region: "South India",
    latitude: 17.3850,
    longitude: 78.4867,
    period: "16th – 19th century CE",
    periodCategory: "indo-islamic",
    artTypes: ["Architecture", "Indo-Islamic Art", "Textile & Craft"],
    tradition: "Qutb Shahi & Nizami Indo-Islamic Art",
    description: "Founded by the Qutb Shahi dynasty and later ruled by the Nizams, a centre of Deccani Indo-Islamic architecture and craft such as Bidriware and Kalamkari.",
    historicalContext: [
      "Founded in 1591 by the Qutb Shahi rulers, Hyderabad developed a distinctive Deccani architectural style visible in monuments such as the Charminar and Golconda Fort, later enriched under the Nizams of Hyderabad.",
      "The wider Deccan region also nurtured decorative crafts including Bidriware metal inlay and Kalamkari hand-painted or block-printed textiles, sustained by court and temple patronage."
    ],
    artisticFeatures: [
      "Deccani Indo-Islamic arch and dome construction",
      "Bidriware (blackened metal with silver inlay)",
      "Kalamkari textile painting and printing",
      "Fortified hilltop architecture (Golconda)"
    ],
    importantWorks: [
      "Charminar",
      "Golconda Fort",
      "Qutb Shahi Tombs",
      "Bidriware and Kalamkari craft traditions"
    ],
    culturalSignificance: "Hyderabad's monuments and crafts document the distinct Deccani strand of Indo-Islamic art, developed somewhat independently of the Mughal courts further north.",
    images: [
      { url: WM("Charminar-Pride_of_Hyderabad.jpg"), alt: "Charminar, Hyderabad", caption: "The Charminar, emblematic monument of Hyderabad.", source: "Wikimedia Commons" }
    ]
  },
  {
    id: "patna",
    name: "Patna",
    state: "Bihar",
    region: "East India",
    latitude: 25.5941,
    longitude: 85.1376,
    period: "Ancient – 20th century CE",
    periodCategory: "ancient",
    artTypes: ["Buddhist Art", "Painting", "Folk Art", "Sculpture"],
    tradition: "Mauryan Art, Patna Kalam & Madhubani Painting",
    description: "Ancient capital of the Mauryan Empire and modern gateway to Bihar's folk painting traditions, including Madhubani and the Patna Kalam miniature style.",
    historicalContext: [
      "As Pataliputra, the city was the capital of the Mauryan Empire under rulers including Ashoka, and later remained an important centre through the Gupta period, with Mauryan polished sandstone sculpture among its notable surviving art forms.",
      "In more recent centuries the wider Bihar region gave rise to the Patna Kalam painting style and the folk tradition of Madhubani (Mithila) painting, traditionally practised by women using natural pigments to decorate walls and, later, paper."
    ],
    artisticFeatures: [
      "Mauryan polished sandstone sculpture (the 'Mauryan polish')",
      "Madhubani painting with bold outlines and dense natural-motif infill",
      "Patna Kalam miniature painting depicting everyday Indian life",
      "Ritual wall and floor painting traditions"
    ],
    importantWorks: [
      "Didarganj Yakshi (Mauryan sculpture)",
      "Madhubani paintings of the Mithila region",
      "Patna Kalam bazaar paintings",
      "Patna Museum collections"
    ],
    culturalSignificance: "Patna and the wider Bihar region bridge India's earliest imperial art (Mauryan sculpture) with continuing folk traditions like Madhubani, illustrating art's long durability at a single geographic centre.",
    images: [
      { url: WM("Didarganj_Yakshi.jpg"), alt: "Didarganj Yakshi sculpture", caption: "The Mauryan-era Didarganj Yakshi, Patna Museum.", source: "Wikimedia Commons" }
    ]
  }
];

/* Art-tradition explorer cards — curated highlights, cross-referencing artLocations */
const artTraditions = [
  { 
    id: "ajanta-painting", 
    name: "Ajanta Painting", 
    region: "West India", 
    period: "Ancient – Early Medieval", 
    description: "Buddhist narrative murals painted on cave walls using the fresco-secco technique.", 
    locationIds: ["ajanta"], 
    image: WM("Padmapani.jpg") 
  },
  { 
    id: "chola-bronze", 
    name: "Chola Bronze Sculpture", 
    region: "South India", 
    period: "Medieval", 
    description: "Lost-wax cast bronze images, most famously the Nataraja, prized for their fluid, precise modelling.", 
    locationIds: ["thanjavur"], 
    image: WM("Shiva_Nataraja,_AK-MAK-189.jpg") 
  },
  { 
    id: "mughal-miniature", 
    name: "Mughal Miniature Painting", 
    region: "North India", 
    period: "Medieval / Early Modern", 
    description: "Courtly manuscript and album painting blending Persian technique with Indian subject matter.", 
    locationIds: ["delhi", "agra"], 
    image: WM("Bichitr_-_Jahangir_preferring_a_sufi_sheikh_to_kings.jpg") 
  },
  { 
    id: "madhubani", 
    name: "Madhubani Painting", 
    region: "East India", 
    period: "Traditional / Living Craft", 
    description: "Folk wall and paper painting from the Mithila region of Bihar, using bold line and natural pigment.", 
    locationIds: ["patna"], 
    image: WM("Mithila-Madhubani_Painting.jpg") 
  },
  { 
    id: "pattachitra", 
    name: "Pattachitra", 
    region: "East India", 
    period: "Medieval – Living Craft", 
    description: "Odisha's traditional painted scroll and cloth art, closely tied to the Jagannath temple culture.", 
    locationIds: ["puri"], 
    image: WM("Pattachitra_painting.jpg") 
  },
  { 
    id: "kalamkari", 
    name: "Kalamkari", 
    region: "South India", 
    period: "Medieval – Living Craft", 
    description: "Hand-painted or block-printed textile art from the Deccan, using natural dyes and narrative motifs.", 
    locationIds: ["hyderabad"], 
    image: WM("Kalamkari_painting.jpg") 
  },
  { 
    id: "rajasthani-miniature", 
    name: "Rajasthani Miniature Painting", 
    region: "North India", 
    period: "Medieval / Early Modern", 
    description: "Regional court painting schools (Mewar, Jaipur, and others) known for saturated colour and narrative detail.", 
    locationIds: ["udaipur", "jaipur"], 
    image: WM("Radha_and_Krishna_in_the_boat_of_love_-_Google_Art_Project.jpg") 
  },
  { 
    id: "kerala-mural", 
    name: "Kerala Mural Painting", 
    region: "South India", 
    period: "Medieval – Living Craft", 
    description: "Temple and palace wall painting from Kerala, painted in natural pigments with distinctive iconography.", 
    locationIds: ["kochi"], 
    image: WM("Mattancherry_palace_murals.jpg") 
  }
];

/* Historical timeline periods, in chronological order. Each id corresponds
   directly to a periodCategory value used in artLocations, so clicking a
   period on the timeline can highlight matching locations with a simple
   equality check. */
const timelinePeriods = [
  { id: "ancient", label: "Ancient India", range: "c. 3rd century BCE – 5th century CE" },
  { id: "early-medieval", label: "Early Medieval", range: "c. 6th – 9th century CE" },
  { id: "medieval", label: "Medieval India", range: "c. 10th – 15th century CE" },
  { id: "indo-islamic", label: "Mughal / Indo-Islamic", range: "c. 16th – 18th century CE" },
  { id: "early-modern", label: "Early Modern", range: "c. 18th – 19th century CE" },
  { id: "colonial", label: "Colonial Period", range: "c. 18th – 20th century CE" },
  { id: "modern", label: "Modern India", range: "20th century CE – present" }
];
