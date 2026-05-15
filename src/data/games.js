import {
  Activity,
  Brain,
  Cpu,
  Eye,
  FlaskConical,
  Gamepad2,
  Leaf,
  Orbit,
  Sprout,
  Target,
  Timer,
  Waves,
} from "lucide-react";

export const games = [
  {
    id: "knifemare",
    title: "KNIFEMARE",
    genre: "Knife-based horror game",
    mood: "Dark, psychological, brutal, tense",
    description:
      "A psychological horror experience where precision, fear, and survival collide through deadly close-quarter combat.",
    longDescription:
      "Every encounter compresses the player into the dangerous space between instinct and restraint. KNIFEMARE uses intimate combat, unstable lighting, and hostile sound design to make every movement feel deliberate.",
    status: "Prototype in active development",
    platforms: ["PC", "Console concept"],
    tags: ["Horror", "Close combat", "Psychological"],
    stack: ["Unity", "C#", "Shader Graph", "FMOD"],
    pillars: ["Precision panic", "Body-distance combat", "Audio-led dread"],
    features: [
      "Directional knife mechanics built around timing and commitment",
      "Adaptive enemy pressure that reacts to hesitation",
      "Distorted memory spaces with shifting routes and lighting",
    ],
    accent: "crimson",
    Icon: Eye,
  },
  {
    id: "phy6",
    title: "PHY6",
    genre: "VR physics powers simulation game",
    mood: "Scientific, futuristic, experimental",
    description:
      "Master six physics-based abilities inside a volatile scientific simulation built for immersive VR interaction.",
    longDescription:
      "PHY6 is built around tactile physical agency. The lab is unstable, responsive, and readable, letting the player bend force, gravity, heat, matter, velocity, and resonance through hand-driven VR systems.",
    status: "Systems prototype",
    platforms: ["VR", "PC"],
    tags: ["VR", "Physics", "Simulation"],
    stack: ["Unity XR", "C#", "OpenXR", "Haptics"],
    pillars: ["Embodied powers", "Readable physics", "Experimental mastery"],
    features: [
      "Six ability families with layered interactions",
      "Room-scale experiments using force, mass, and momentum",
      "Holographic feedback designed for fast VR readability",
    ],
    accent: "glacial",
    Icon: Orbit,
  },
  {
    id: "harvest-season",
    title: "HARVEST SEASON",
    genre: "2D top-down farming game",
    mood: "Peaceful, cozy, seasonal",
    description:
      "Grow crops, manage seasonal harvests, and build a thriving farming life through changing seasons.",
    longDescription:
      "HARVEST SEASON treats routine as ritual. Planting, harvesting, trading, and restoring the land unfold through painterly seasons, small discoveries, and systems that reward gentle long-term care.",
    status: "Design exploration",
    platforms: ["PC", "Handheld concept"],
    tags: ["Farming", "Cozy", "2D"],
    stack: ["Godot", "GDScript", "Aseprite", "Wwise"],
    pillars: ["Seasonal rhythm", "Cozy systems", "Land as memory"],
    features: [
      "Crop planning shaped by weather and soil mood",
      "Seasonal town routines with low-pressure progression",
      "Painterly tile worlds with wind, water, and dusk lighting",
    ],
    accent: "moss",
    Icon: Sprout,
  },
];

export const philosophy = [
  {
    title: "Gameplay First",
    text: "Mechanics lead the emotional shape of the world.",
    Icon: Gamepad2,
  },
  {
    title: "Atmosphere Matters",
    text: "Light, sound, tempo, and silence carry meaning.",
    Icon: Waves,
  },
  {
    title: "Art Through Interaction",
    text: "The player should feel the image, not only see it.",
    Icon: Brain,
  },
  {
    title: "Systems Create Stories",
    text: "Good rules leave room for strange, personal moments.",
    Icon: Cpu,
  },
];

export const galleryItems = [
  { id: "g1", game: "KNIFEMARE", title: "Hallway pressure study", tone: "horror" },
  { id: "g2", game: "PHY6", title: "Containment field sketch", tone: "sci" },
  { id: "g3", game: "HARVEST SEASON", title: "Late summer farm plot", tone: "farm" },
  { id: "g4", game: "KNIFEMARE", title: "Combat silhouette board", tone: "horror" },
  { id: "g5", game: "PHY6", title: "Ability calibration UI", tone: "sci" },
  { id: "g6", game: "HARVEST SEASON", title: "Rain path mock render", tone: "farm" },
];

export const studioStats = [
  { label: "Interactive mood systems", value: "06", Icon: Activity },
  { label: "Experimental prototypes", value: "12", Icon: FlaskConical },
  { label: "Gameplay pillars per project", value: "03", Icon: Target },
  { label: "Seasonal worlds planned", value: "04", Icon: Leaf },
  { label: "Seconds to first feeling", value: "08", Icon: Timer },
];
