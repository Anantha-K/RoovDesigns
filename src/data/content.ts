type Shot = { src: string; caption: string; ratio: number; place: "wide" | "left" | "right" | "half" };

/** A photo on the Selected works wall. On phones, two `paired` photos in a row share a line. */
type Hung = { src: string; alt: string; ratio: number; size: number; paired?: boolean };

export const projects = [
  {
    id: 1,
    title: "The Haven",
    tour: [
      { src: "/P1.jpg", caption: "From the drive, with the carport on the left", ratio: 1920 / 1292, place: "wide" },
      { src: "/P3.jpg", caption: "The front of the house, face on", ratio: 1920 / 1314, place: "left" },
      { src: "/P4.jpg", caption: "The porch", ratio: 1920 / 1080, place: "right" },
      { src: "/P6.jpg", caption: "Looking out to the pool from inside", ratio: 1920 / 1314, place: "wide" },
      { src: "/P5.jpg", caption: "The pool, beside the glass doors", ratio: 1920 / 1314, place: "left" },
    ] as Shot[],
    summary: "A house with steep tiled roofs, from the gate through to the pool.",
    wall: [
      { src: "/P2.jpg", alt: "The house seen from its front gate", ratio: 1920 / 1314, size: 1 },
      { src: "/P4.jpg", alt: "Porch with three chairs and wall lights", ratio: 1920 / 1080, size: 0.62, paired: true },
      { src: "/P6.jpg", alt: "View through the window to the pool", ratio: 1920 / 1314, size: 0.84, paired: true },
      { src: "/P5.jpg", alt: "Pool beside the glass doors", ratio: 1920 / 1314, size: 0.62 },
    ] as Hung[],
    location: "Malibu, CA",
    tag: "Residential",
    year: "2025",
    image: "/P1.jpg",
    description: "Perched on the rugged coastline of Malibu, The Haven is a sanctuary of brutalist poetry and refined minimalism. The architecture embraces raw, monumental forms that contrast with the softness of the Pacific Ocean, creating a living space that feels both deeply grounded and effortlessly serene.",
    editorial: [
      { title: "The Concept", text: "Our primary objective was to design a home that feels like an extension of the cliffside. By utilizing board-formed concrete and sweeping expanses of frameless glass, we aimed to create a fortress of solitude that still remains completely open to the vastness of the horizon." },
      { title: "The Process", text: "Working with the challenging topography required anchoring massive concrete cantilevers deep into the bedrock. The material palette is intentionally austere—exposed concrete, travertine, and smoked oak—allowing the ever-changing light of the ocean to serve as the primary artwork." },
      { title: "The Outcome", text: "The resulting residence is a testament to structural ambition and quiet luxury. The monumental scale of the interiors instills a sense of awe, yet the spaces remain deeply intimate, offering a perfect refuge from the chaos of modern life." }
    ],
    details: ["6,200 sqft", "Completed 2025", "Private Coastal Estate"],
    gallery: ["/P1.jpg", "/P2.jpg", "/P3.jpg", "/P4.jpg", "/P5.jpg", "/P6.jpg"]
  },
  {
    id: 2,
    title: "Midnight Suite",
    tour: [
      { src: "/P22.jpg", caption: "The bedroom, with a lamp hung on each side of the bed", ratio: 1280 / 720, place: "wide" },
    ] as Shot[],
    summary: "A bedroom and dining corner in warm, low light.",
    wall: [
      { src: "/P21.jpg", alt: "Dining corner with a brass pendant light", ratio: 1280 / 720, size: 0.9 },
      { src: "/P22.jpg", alt: "Bedroom with hanging bedside lamps", ratio: 1280 / 720, size: 0.66 },
    ] as Hung[],
    location: "Manhattan, NY",
    tag: "Hospitality",
    year: "2023",
    image: "/P21.jpg",
    description: "A dark, moody, and deeply intimate space designed for a boutique hotel in Manhattan. The Midnight Suite uses rich textures—velvet, smoked glass, and blackened steel—to create an atmosphere of sophisticated seclusion amidst the chaotic energy of the city.",
    editorial: [
      { title: "The Concept", text: "In a city that never sleeps, we wanted to design a sanctuary that embraces the night. The Midnight Suite was conceptualized as a sensory retreat, utilizing deep, saturated hues and highly tactile materials to cocoon guests from the frantic pace of Manhattan." },
      { title: "The Process", text: "Lighting was the most critical element of this project. Instead of flooding the space with overhead fixtures, we utilized indirect, concealed LED strips and low-level sculptural lamps. The walls were clad in acoustic paneling wrapped in charcoal velvet to completely deaden street noise." },
      { title: "The Outcome", text: "The suite has become the most requested room in the hotel. It provides an immediate psychological shift the moment you walk through the door—a dramatic, luxurious embrace that feels worlds away from the busy avenues just several floors below." }
    ],
    details: ["1,200 sqft", "Completed 2023", "Boutique Hospitality"],
    gallery: ["/P21.jpg", "/P22.jpg", "/P1.jpg", "/P2.jpg", "/P6.jpg"]
  },
  {
    id: 3,
    title: "Marble & Oak",
    tour: [
      { src: "/room-panels.jpg", caption: "A second bedroom, with fluted panels", ratio: 1450 / 1089, place: "half" },
      { src: "/room-marble.jpg", caption: "The same bedroom, with marble and brass", ratio: 1450 / 1089, place: "half" },
    ] as Shot[],
    summary: "Bedrooms built around a marble wall.",
    wall: [
      { src: "/P31.jpg", alt: "Bedroom with a marble wall and tall grey wardrobes", ratio: 1600 / 1311, size: 1 },
      { src: "/room-marble.jpg", alt: "Bedroom with a marble and brass wall", ratio: 1450 / 1089, size: 0.66 },
    ] as Hung[],
    location: "London, UK",
    tag: "Commercial",
    year: "2023",
    image: "/P31.jpg",
    description: "A high-end retail experience defined by its bold materiality. Marble & Oak contrasts the cold, monumental presence of Calacatta marble with the warm, organic grain of European white oak, resulting in a space that feels both grounded and ethereal.",
    editorial: [
      { title: "The Concept", text: "We set out to create a retail environment that felt less like a store and more like a modern art gallery. The core idea was to juxtapose extreme heaviness with organic warmth, creating a tactile journey for customers as they navigate the collections." },
      { title: "The Process", text: "Sourcing the perfect Calacatta marble slabs took months, as we needed specific veining patterns to run continuously across massive display plinths. The European oak was hand-finished on-site to achieve a matte, raw texture that contrasts beautifully with the polished stone." },
      { title: "The Outcome", text: "The flagship store now serves as a physical embodiment of the brand's identity. The careful balance of materials encourages customers to linger longer, interact with the surfaces, and experience the products in an environment that radiates quiet luxury." }
    ],
    details: ["2,800 sqft", "Completed 2023", "Retail Flagship"],
    gallery: ["/P31.jpg", "/P32.jpg", "/P33.jpg", "/P34.jpg", "/P4.jpg"]
  },
];

/** Services in the order a home is made. */
export const SERVICE_ORDER = [2, 5, 3, 4, 1];

export const servicesList = [
  {
    id: 1,
    number: "01",
    title: "Interior Designing",
    detail: [
      "We start with the room itself: how you move through it, where the daylight falls and what the structure allows.",
      "Only then do we choose furniture. Every material is picked for how it feels to touch and how it takes the light.",
    ],
    summary: "Walls, ceilings, furniture and light, designed together as one room.",
    description: "We sculpt spaces from the inside out. Our architectural approach ensures every wall, ceiling, and transition is purposefully designed to elevate the flow of light and movement.",
    longDescription: "Interior designing at Roov is not merely about decorating a room; it is about sculpting volume and curating atmosphere. We approach interiors architecturally, considering how spatial flow, natural light, and structural elements can be optimized before a single piece of furniture is selected. Every material is chosen for its tactile quality, every shadow for its dramatic effect, resulting in spaces that resonate on a profound emotional level.",
    tag: "Design",
    stat: "150+",
    statLabel: "Spaces Designed",
    image: "/P4.jpg"
  },
  {
    id: 2,
    number: "02",
    title: "Planning",
    detail: [
      "You feel good planning more than you see it. We look at how you move through a day, then place each room to suit.",
      "Spaces for guests and private rooms each get their own place, and moving between them stays easy.",
    ],
    summary: "We work out how the rooms connect, so the layout suits the way you live.",
    description: "The luxury of space is defined by how you move through it. We obsess over proportions and adjacencies to create layouts that feel intuitively right and effortlessly grand.",
    longDescription: "Spatial planning is the invisible foundation of great design. We meticulously map human movement and behavior to create layouts that maximize efficiency without compromising on elegance. By rethinking traditional adjacencies, we unlock the true potential of a footprint, ensuring that the transition between public entertaining areas and private sanctuaries is seamless, intuitive, and effortlessly grand.",
    tag: "Spatial",
    stat: "8yr",
    statLabel: "Avg. Client Relationship",
    image: "/P5.jpg"
  },
  {
    id: 3,
    number: "03",
    title: "3D Elevation",
    detail: [
      "Before building starts, we model your home in 3D, so you can judge its size, its shape and how the materials work together.",
      "We also study how the sun falls on the front at different times of day, and refine the design from there.",
    ],
    summary: "See the outside of your home in 3D before construction starts.",
    description: "Visualize your dreams before they are built. We craft stunning 3D architectural elevations that breathe life into blueprints, giving you a tangible sense of scale and materiality.",
    longDescription: "Our 3D elevation services bridge the gap between imagination and reality. Before construction begins, we build exact digital replicas of your project. This allows us to study the massing, understand how sunlight interacts with the facade at different times of day, and refine the architectural language until it is perfect. It is a vital tool for ensuring that the physical result is exactly as stunning as the original concept.",
    tag: "Vision",
    stat: "4K",
    statLabel: "Ultra-HD Clarity",
    image: "/P6.jpg"
  },
  {
    id: 4,
    number: "04",
    title: "Rendering & Visualization",
    detail: [
      "We work out how light falls on every surface, so you see the materials and furniture as they’ll look in the room.",
      "Seeing it first takes out the guesswork, so you can make decisions with confidence.",
    ],
    summary: "Realistic images of the finished space, with its materials, furniture and light.",
    description: "Immerse yourself in photorealistic digital twins of your future spaces. Our high-fidelity renderings capture the exact interplay of natural light, textures, and bespoke furniture.",
    longDescription: "We don't just create images; we craft atmospheres. Our high-fidelity rendering and visualization services produce photorealistic digital twins of your future spaces. By precisely calculating the physics of light bouncing off custom textures and bespoke furniture, we provide you with a visceral, emotional preview of your project. This hyper-realistic approach eliminates guesswork and empowers you to make confident design decisions.",
    tag: "Immersive",
    stat: "100%",
    statLabel: "True to Life",
    image: "/P1.jpg"
  },
  {
    id: 5,
    number: "05",
    title: "Plan Approval Assistance",
    detail: [
      "Plans have to meet municipal codes and zoning rules before work can start. We take care of that for you.",
      "We work with structural engineers, city planners and the authorities to keep your project moving from design to construction.",
    ],
    summary: "We prepare the drawings and handle the municipal approvals for you.",
    description: "Navigating regulatory landscapes with ease. Our dedicated team manages all architectural blueprints and municipal approvals, ensuring your project moves seamlessly from concept to construction.",
    longDescription: "The most brilliant design is useless if it cannot be built. Navigating the labyrinth of municipal codes, zoning laws, and permitting processes can be the most stressful part of any project. Our dedicated team manages this entire ecosystem for you. We liaise with structural engineers, city planners, and regulatory bodies to ensure that your architectural blueprints are fully compliant, facilitating a seamless transition from concept to construction with zero friction.",
    tag: "Execution",
    stat: "Zero",
    statLabel: "Compliance Delays",
    image: "/P2.jpg"
  },
];
