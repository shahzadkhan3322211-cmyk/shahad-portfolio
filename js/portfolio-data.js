/**
 * Easy-to-edit portfolio configuration for Shahzad.
 *
 * HOW TO ADD A NEW VIDEO LATER:
 *   1. Drop your video file in D:\Portfolio (or assets/videos/) and a thumbnail in assets/thumbs/.
 *   2. Add a new object to `projects` below matching one of the `categoryKey` values:
 *      "product" | "transformation" | "storytelling" | "color"
 *   3. Save and refresh — the folder count, card layout, and modal player update automatically.
 *
 * NOTE: Existing original video filenames in D:\Portfolio are referenced directly
 * (untouched, unrenamed, unmoved).
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Shahzad",
    greeting: "Hi, I'm Shahzad.",
    title: "AI Video Creator | Creative Video Editor",
    intro:
      "I create engaging visual content using AI-powered tools, combining product advertising, creative storytelling, and video editing to bring ideas to life.",
    about:
      "I'm a creative AI video creator focused on producing engaging product advertisements, AI-generated visuals, and storytelling videos. I enjoy exploring new creative workflows and combining AI tools with video editing to turn ideas into visual content.",
    photo: "assets/opt/profile.webp",
    photoSrcset: "assets/opt/profile-sm.webp 560w, assets/opt/profile.webp 840w",
    photoAlt: "Portrait photo of Shahzad, AI Video Creator and Creative Video Editor",
    /**
     * Secondary stylish portrait used in the scroll-driven showcase section.
     * Original untouched source: Image-2.jpg.jpeg. Served via optimized WebP.
     */
    secondaryPhoto: "assets/opt/portrait-2.webp",
    secondaryPhotoAlt: "Stylish low-angle portrait of Shahzad against a bright blue sky",
    /**
     * Replace `assets/sk-logo.svg` with your own supplied SK logo file at any time,
     * or update this path below.
     */
    logo: "assets/sk-logo.svg",
    logoAlt: "SK Monogram Logo"
  },

  /**
   * Confirmed contact details for Shahzad.
   */
  contact: [
    {
      id: "email",
      label: "Email",
      value: "shahzadkhan3322211@gmail.com",
      href: "mailto:shahzadkhan3322211@gmail.com?subject=Portfolio%20Inquiry",
      actionLabel: "Send email",
      isPlaceholder: false,
      icon: "mail"
    },
    {
      id: "instagram",
      label: "Instagram",
      value: "@gullyboy0.01",
      href: "https://www.instagram.com/gullyboy0.01/",
      actionLabel: "Open Instagram",
      isPlaceholder: false,
      icon: "instagram"
    },
    {
      id: "phone",
      label: "Phone / WhatsApp",
      value: "03190930776",
      href: "https://wa.me/923190930776?text=Hi%20Shahzad%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
      actionLabel: "Message on WhatsApp",
      isPlaceholder: false,
      icon: "whatsapp"
    }
  ],

  /**
   * Authentic official brand logos downloaded locally into assets/logos/.
   * Set `mono: true` for single-color currentColor marks so they automatically
   * invert cleanly on dark theme and render crisp dark on light theme.
   */
  tools: [
    {
      id: "higgsfield",
      name: "Higgsfield",
      role: "AI Video",
      logo: "assets/logos/higgsfield.svg",
      mono: false,
      rounded: true
    },
    {
      id: "luma",
      name: "Luma AI",
      role: "AI Video",
      logo: "assets/logos/luma.svg",
      mono: false,
      rounded: false
    },
    {
      id: "chatgpt",
      name: "ChatGPT",
      role: "Creative Workflow",
      logo: "assets/logos/chatgpt.svg",
      mono: true,
      rounded: false
    },
    {
      id: "claude",
      name: "Claude",
      role: "Writing & Direction",
      logo: "assets/logos/claude.svg",
      mono: false,
      rounded: false
    },
    {
      id: "nanobanana",
      name: "Nano Banana",
      role: "Image Generation",
      logo: "assets/logos/nanobanana.svg",
      mono: false,
      rounded: false
    },
    {
      id: "leonardo",
      name: "Leonardo AI",
      role: "Image Generation",
      logo: "assets/logos/leonardo.png",
      mono: false,
      rounded: true
    },
    {
      id: "elevenlabs",
      name: "ElevenLabs",
      role: "AI Voice & Audio",
      logo: "assets/logos/elevenlabs.svg",
      mono: true,
      rounded: false
    },
    {
      id: "suno",
      name: "Suno",
      role: "AI Music",
      logo: "assets/logos/suno.svg",
      mono: true,
      rounded: false
    },
    {
      id: "veo",
      name: "Google Flow / Veo",
      role: "AI Filmmaking",
      logo: "assets/logos/veo.svg",
      mono: false,
      rounded: false
    }
  ],

  /**
   * Four images displayed in the 3D circular rotating showcase immediately
   * before the About / Introduction section.
   * Originals (x1.png, x2.jpeg, x3.jpeg, x4.png) remain untouched in D:\Portfolio.
   * x2.jpeg is byte-identical to Image-2.jpg.jpeg, so both reuse portrait-2.webp (zero duplicate download).
   */
  orbitGallery: [
    {
      id: "x1",
      src: "assets/opt/x1.webp",
      alt: "Portrait artwork X1 featuring dark lighting and candlestick chart eye reflection",
      label: "Visual 01"
    },
    {
      id: "x2",
      src: "assets/opt/portrait-2.webp",
      alt: "Low-angle portrait X2 against a bright blue sky",
      label: "Visual 02"
    },
    {
      id: "x3",
      src: "assets/opt/x3.webp",
      alt: "Overhead stylized costume portrait X3",
      label: "Visual 03"
    },
    {
      id: "x4",
      src: "assets/opt/x4.webp",
      alt: "Editorial dark-suit portrait X4",
      label: "Visual 04"
    }
  ],

  /**
   * Four organized project category folders.
   */
  categories: [
    {
      key: "product",
      index: "01",
      title: "Product Advertisements",
      shortTitle: "Product Ads",
      accent: "purple",
      icon: "film",
      description:
        "Three product-advertising video edits showcasing different visual styles, lighting setups, and pacing."
    },
    {
      key: "transformation",
      index: "02",
      title: "AI Character Transformation",
      shortTitle: "AI Transformation",
      accent: "violet",
      icon: "sparkles",
      description:
        "AI-generated character transformation projects edited across varied cinematic lighting environments and dramatic scenes."
    },
    {
      key: "storytelling",
      index: "03",
      title: "Animated Storytelling",
      shortTitle: "Storytelling",
      accent: "teal",
      icon: "book",
      description:
        "A vertical 2D flat-vector animated story combining narrative pacing, illustration, and expressive characters."
    },
    {
      key: "color",
      index: "04",
      title: "Color Grading",
      shortTitle: "Color Grading",
      accent: "amber",
      icon: "palette",
      description:
        "A before-and-after color-grading showcase comparing original footage against the final graded look."
    }
  ],

  /**
   * Six verified local video projects.
   * Durations match the HTML5 video player readout. Aspect ratios verified via ffprobe.
   */
  projects: [
    {
      id: "product-1",
      categoryKey: "product",
      categoryLabel: "Product Advertisements",
      index: "01",
      title: "Product 1 — Patterned Glasses Ad",
      src: "Product 1.mp4",
      thumbnail: "assets/thumbs/product-1.webp",
      duration: "0:15",
      aspect: "16:9",
      resolution: "1280 × 720",
      craft: "Multi-shot editing, turntable displays, split-screen layout & neon lifestyle cuts",
      shortDescription:
        "An upbeat product ad featuring black-and-white patterned square-frame glasses across close-ups, vinyl turntable shots, and neon-lit lifestyle portraits.",
      description:
        "Shows a pair of black-and-white patterned square-frame glasses (no brand name visible on the frame or gold-toned hinge). The edit combines macro detail shots, hand-held reveals, spinning vinyl turntable displays against pink backdrops, a three-panel split-screen sequence, and neon-lit lifestyle portraits."
    },
    {
      id: "product-2",
      categoryKey: "product",
      categoryLabel: "Product Advertisements",
      index: "02",
      title: "Product 2 — Avocado Cream Ad",
      src: "Product 2.mp4",
      thumbnail: "assets/thumbs/product-2.webp",
      duration: "0:15",
      aspect: "16:9",
      resolution: "1280 × 720",
      craft: "Ingredient visual pacing, texture close-ups & clean commercial editing",
      shortDescription:
        "A bright skincare ad featuring jars visibly labeled Soapex Nourishing Moisturising Cream (Avocado Oil) with avocado, water-ripple, and portrait visuals.",
      description:
        "Shows a skincare product ad centered on jars visibly labeled 'Soapex Nourishing Moisturising Cream — Avocado Oil (For Normal Skin).' The sequence blends halved avocado and water-ripple shots with creamy texture close-ups, on-skin application, palm-leaf framing, smiling portrait footage, and a closing product shot."
    },
    {
      id: "product-3",
      categoryKey: "product",
      categoryLabel: "Product Advertisements",
      index: "03",
      title: "Product 3 — Black Sneaker Ad",
      src: "Product 3.mp4",
      thumbnail: "assets/thumbs/product-3.webp",
      duration: "0:25",
      aspect: "16:9",
      resolution: "1280 × 720",
      craft: "Low-key studio lighting, luminous outline sweeps, macro texture & splash cuts",
      shortDescription:
        "A dark, studio-lit product ad featuring a black athletic running sneaker (visible Swoosh emblem) with glowing logo sweeps and splash reflections.",
      description:
        "Shows a black running sneaker (featuring a visible silver/white Swoosh logo; exact shoe model not stated) presented in low-key studio lighting. The edit combines floating angle shots, a glowing white outline sweep across the logo, a macro mesh-stitching close-up, a high-contrast splash landing, and a dark mirror-reflection finale."
    },
    {
      id: "swipe",
      categoryKey: "transformation",
      categoryLabel: "AI Character Transformation",
      index: "04",
      title: "Swipe — AI Character Transformation",
      src: "sweep.mp4",
      thumbnail: "assets/thumbs/sweep.webp",
      duration: "0:24",
      aspect: "1:1",
      resolution: "960 × 960",
      craft: "AI-generated character transformation visuals & lighting-matched scene editing",
      shortDescription:
        "My AI-generated character transformation project cutting across cinematic garage, vehicle, golden-hour, blue club silhouette, and corridor scenes.",
      description:
        "My AI-generated character transformation project edited in a square 1:1 format. The video moves through varied environments—including a warm golden-hour garage, car interiors, close-up expressions, a cool blue-lit crowd silhouette, and a bright hallway walk—keeping the transformed character consistent across changing lighting."
    },
    {
      id: "client-project",
      categoryKey: "transformation",
      categoryLabel: "AI Character Transformation",
      index: "05",
      title: "Client Project",
      src: "Client-Project.mp4.mp4",
      thumbnail: "assets/thumbs/client-project.webp",
      duration: "0:13",
      aspect: "1:1",
      resolution: "640 × 640",
      craft: "AI character generation, dramatic scene transitions & cinematic video editing",
      shortDescription:
        "An AI character generation and video editing project cutting across indoor portraits, backlit silhouettes, outdoor shots, and dramatic close-up scenes.",
      description:
        "A square 1:1 AI character generation and video editing project featuring the same character across multiple cinematic moods—including a clean indoor portrait, an over-the-shoulder glance, a backlit doorway silhouette, outdoor courtyard shots, a gritty intense close-up, and a stark overhead-lit frame."
    },
    {
      id: "c2-client-video",
      categoryKey: "transformation",
      categoryLabel: "AI Character Transformation",
      index: "06",
      title: "C2 Client Video — Define Aura",
      src: "c2.mp4",
      thumbnail: "assets/thumbs/c2.webp",
      duration: "0:29",
      aspect: "1:1",
      resolution: "1080 × 1080",
      craft: "AI character storytelling, night-to-day contrast cuts & kinetic text overlay",
      shortDescription:
        "A square 1:1 client video labeled 'DEFINE AURA' contrasting moody night crowd scenes with bright daytime character cuts.",
      description:
        "My C2 client video edited in a square 1:1 format with a centered 'DEFINE AURA' title overlay throughout. The sequence moves between dramatic night crowd scenes centered on a black-hoodie lead character, shocked crowd reactions, and bright daytime interior portrait cuts."
    },
    {
      id: "best-edit",
      categoryKey: "transformation",
      categoryLabel: "AI Character Transformation",
      index: "07",
      title: "BEST EDIT",
      src: "BAST EDITE.mp4",
      thumbnail: "assets/thumbs/best-edit.webp",
      duration: "0:56",
      aspect: "1:1",
      resolution: "1080 × 1080",
      craft: "AI character insertion, cinematic fantasy compositing & dramatic reaction editing",
      shortDescription:
        "A square 1:1 cinematic edit integrating a custom character into a dramatic fortress scene with armored guards, royal figures, and fire-breathing dragon action.",
      description:
        "My showcase edit ('BEST EDIT') blending AI character insertion with dramatic scene-by-scene storytelling. Set before towering stone battlements lined with red banners and armored guards, the video weaves close-up character reactions, sword draws, emotional dialogue beats, and aerial dragon fire sequences into a cohesive 1:1 cut."
    },
    {
      id: "story",
      categoryKey: "storytelling",
      categoryLabel: "Animated Storytelling",
      index: "08",
      title: "Story — The Wooden Ship Voyage",
      src: "storey.mp4",
      thumbnail: "assets/thumbs/storey.webp",
      duration: "0:47",
      aspect: "9:16",
      resolution: "1080 × 1920",
      craft: "Vertical 2D flat-vector animation, character expression framing & story pacing",
      shortDescription:
        "A vertical 2D animated story following a grand wooden ship, a crowned king, a gusting storm cloud, salvage efforts, and a spotlighted display hall finale.",
      description:
        "My animated storytelling project crafted in a vertical 9:16 flat-vector illustration style. It follows a large wooden ship departing a coastal town, an upset king watching through a stone-hall window, a wind-blowing cloud tilting the vessel, reactions from the king and townspeople, yellow salvage rigs, and a closing spotlighted indoor display scene."
    },
    {
      id: "color",
      categoryKey: "color",
      categoryLabel: "Color Grading",
      index: "09",
      title: "Color — Dolomites Before & After",
      src: "colour.mp4",
      thumbnail: "assets/thumbs/colour.webp",
      duration: "0:15",
      aspect: "1:1",
      resolution: "1080 × 1080",
      craft: "Stacked Original vs. Edit color grading enhancing warmth, contrast & sky tones",
      shortDescription:
        "A stacked before-and-after color-grading showcase comparing 'original' and 'Edit' sunset mountain clips labeled 'DOLOMITES.'",
      description:
        "My video color-grading project presented as a top-and-bottom comparison across four alpine sunset scenes labeled 'DOLOMITES' (with the graded 'Edit' stacked above the 'original' footage). The grade deepens shadow contrast, warms golden-hour highlights, and enriches orange-amber sky tones while keeping mountain detail clear."
    }
  ]
};
