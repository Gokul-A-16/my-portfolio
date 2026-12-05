/**
 * =========================================================================
 * GOKUL PORTFOLIO - CENTRAL DATA CONFIGURATION
 * =========================================================================
 * 
 * Instructions for Gokul:
 * You can edit all your personal information, projects, certificates, photos,
 * and social media handles right here in this file!
 * 
 * - To change your social links: update `socialLinks` below.
 * - To change your profile photos: place your images in `public/images/` and update the paths.
 * - To update your resume: replace `public/resume.pdf`.
 * - To add or edit editing projects: edit the `editingProjects` array.
 * - To add or edit software projects: edit the `technicalProjects` array.
 * - To add certificates: edit the `certificates` array (mark `isTopHighlight: true` to pin).
 * =========================================================================
 */

export interface PersonalInfo {
  name: string;
  tagline: string;
  roles: string[];
  institution: string;
  institutionShort: string;
  department: string;
  departmentShort: string;
  degree: string;
  batch: string;
  location: string;
  bioShort: string;
  bioLong: string[];
  aboutBio: string[];
  educationTimeline: {
    year: string;
    degree: string;
    institution: string;
    description: string;
  }[];
  educationTrack: {
    status: string;
    degree: string;
    institution: string;
    description: string;
  }[];
  interests: string[];
  heroPortraitPlaceholder: string;
  aboutPortraitPlaceholder: string;
  resumeUrl: string;
}

export interface SocialLinks {
  github: string;
  instagram: string;
  linkedin: string;
  whatsappNumber: string; // E.g. "919876543210" without '+' or spaces for direct wa.me link
  whatsappMessage: string;
  email: string;
  phoneDisplay: string;
  youtube?: string;
  behance?: string;
}

export interface EditingShowreel {
  title: string;
  tagline: string;
  timecode: string;
  resolution: string;
  fps: string;
  audioSampleRate: string;
  colorSpace: string;
  videoEmbedUrl?: string; // YouTube / Vimeo embed URL or MP4 link
  placeholderNotice: string;
  description: string;
}

export interface EditingProject {
  id: string;
  title: string;
  category: 'Reels & Shorts' | 'Commercial & Promos' | 'Color Grading & VFX' | 'Narrative & YouTube' | 'Posters & Thumbnails';
  type: 'video' | 'comparison' | 'poster' | 'thumbnail';
  description: string;
  role: string;
  toolsUsed: string[];
  duration?: string;
  aspectRatio: '16:9' | '9:16' | '1:1' | '4:5';
  thumbnailUrl: string;
  videoUrl?: string;
  fullWorkUrl?: string;
  featured: boolean;
  // For Color Grading & VFX before/after split slider
  beforeAfter?: {
    beforeImage: string;
    afterImage: string;
    beforeLabel: string;
    afterLabel: string;
  };
}

export interface TechnicalProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  highlights: string[];
  category: 'Full Stack' | 'Systems & CSBS' | 'Frontend UI' | 'Algorithms';
  featured: boolean;
  timecodeBadge: string;
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  skills: {
    name: string;
    level: string; // e.g. "Advanced", "Proficient", "Core"
    tag?: string;
    description?: string;
  }[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: 'Editing & Creative' | 'Technical & CSBS' | 'Academic & College' | 'Workshops & Hackathons';
  isTopHighlight: boolean;
  credentialId?: string;
  verificationUrl?: string;
  skillsCovered: string[];
  description: string;
  imagePlaceholder: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  date: string;
  category: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  placeholderUrl: string;
}

// -------------------------------------------------------------
// MAIN PORTFOLIO DATA
// -------------------------------------------------------------

export const personalInfo: PersonalInfo = {
  name: "GOKUL",
  tagline: "Graphic Designer & Software Developer",
  roles: [
    "Graphic Designer",
    "Software Developer",
    "Poster Design",
    "Creative Portfolio"
  ],
  institution: "Creative Portfolio",
  institutionShort: "Gokul",
  department: "Design & Development",
  departmentShort: "Creative",
  degree: "Graphic Design & Software Development",
  batch: "Creative Learner",
  location: "Tamil Nadu, India",
  bioShort: "I turn creative ideas into bold visual stories — from striking posters and polished designs to modern websites that work beautifully. I also enjoy bringing people and plans together, coordinating events with clear communication, smooth execution, and a fresh creative touch.",
  bioLong: [
    "I am Gokul, a beginner graphic designer and software developer with a passion for turning ideas into clear, engaging visuals and digital experiences.",
    "My creative work centers on the invisible art of editing: precise pacing, rhythm-driven cuts, atmospheric sound design, dynamic motion keyframes, and nuanced color grading. I treat every sequence like an engineered system — every frame must justify its existence and evoke the intended emotion.",
    "Alongside design, I am learning software development and building projects that improve my problem-solving and technical skills."
  ],
  aboutBio: [
    "I’m Gokul, from Thoothukudi, currently pursuing a B.Tech in Computer Science and Business Systems at Ramco Institute of Technology, Rajapalayam. I’m drawn to the space where creative ideas meet practical execution—whether that means designing something people notice or helping an event run smoothly.",
    "Poster editing is one of my favourite ways to express an idea. I enjoy working with colours, layouts, and small details to turn a simple concept into a design with its own identity. I also enjoy coordinating events: planning the details, working with people, and seeing an idea come to life in the real world.",
    "I’m at the beginning of my journey in graphic design and software development, and I’m building both skills through practice and projects. I like to experiment, learn from each attempt, and keep improving. Give me an idea, and I’ll be thinking about how to make it look better, work better, and leave an impression."
  ],
  educationTimeline: [
    {
      year: "2022 — Present",
      degree: "Design & Development Journey",
      institution: "Independent Learning",
      description: "Exploring graphic design, poster creation, programming, and modern web development."
    },
    {
      year: "Higher Secondary",
      degree: "Computer Science & Mathematics Stream",
      institution: "School Education (State Board / CBSE)",
      description: "Foundational studies in mathematics, programming, logic, and multimedia arts."
    }
  ],
  educationTrack: [
    {
      status: "Pursuing",
      degree: "B.Tech – Computer Science and Business Systems",
      institution: "Ramco Institute of Technology, Rajapalayam",
      description: "Currently pursuing my undergraduate degree, gaining knowledge in programming, business systems, software development, and emerging technologies while strengthening my creative and problem-solving abilities."
    },
    {
      status: "Completed",
      degree: "12th Standard · Higher Secondary Education",
      institution: "Geetha Matriculation Higher Secondary School, Muthiyapuram, Thoothukudi",
      description: "Completed my schooling with a strong academic foundation while developing creativity, teamwork, communication, and an early interest in technology."
    },
    {
      status: "Completed",
      degree: "10th Standard · Secondary School Education",
      institution: "Geetha Matriculation Higher Secondary School, Muthiyapuram, Thoothukudi",
      description: "Built strong fundamentals in academics, communication, teamwork, and creative problem solving."
    }
  ],
  interests: [
    "Poster Design",
    "Graphic Design",
    "Creative Visuals",
    "UI Design",
    "Web Development",
    "Algorithms & Business Logic"
  ],
  heroPortraitPlaceholder: "/images/about-gokul.jpeg",
  aboutPortraitPlaceholder: "/images/about-portrait.jpg",
  resumeUrl: "/resume.pdf"
};

export const socialLinks: SocialLinks = {
  github: "https://github.com/GOKULMULLAI",
  instagram: "https://www.instagram.com/mullai.gokul/",
  linkedin: "https://www.linkedin.com/in/gokul-36793a3b1/",
  whatsappNumber: "918148164495", // EDIT HERE: Your WhatsApp phone number (country code + number, e.g. 919876543210)
  whatsappMessage: "Hello Gokul! I saw your portfolio and would love to collaborate with you on a project.",
  email: "gokulmullai55@gmail.com", // EDIT HERE: Your email address
  phoneDisplay: "+91 81481 64495", // EDIT HERE: Your phone number formatted for display
  youtube: "https://youtube.com/@your-channel",
  behance: "https://behance.net/your-portfolio"
};

export const showreelData: EditingShowreel = {
  title: "GOKUL — CREATIVE EDITING SHOWREEL",
  tagline: "High-energy cuts, kinetic typography, pacing, and color science",
  timecode: "00:01:48:24",
  resolution: "3840 x 2160 UHD [4K 24fps]",
  fps: "23.976 FPS",
  audioSampleRate: "48.0 kHz 24-Bit Stereo",
  colorSpace: "DaVinci Wide Gamut / Rec.709",
  placeholderNotice: "Showreel preview placeholder. Replace with your YouTube, Vimeo, or MP4 showreel video link in portfolioData.ts.",
  description: "A dynamic montage demonstrating fast cut rhythms, beat-synced transitions, audio foley work, camera stabilization, and cinematic color palettes."
};

export const editingProjects: EditingProject[] = [
  {
    id: "edit-1",
    title: "Cinematic Rhythm & Speed Ramp Showreel",
    category: "Reels & Shorts",
    type: "video",
    description: "High-impact short-form edit featuring speed ramps, sound foley layering, optical flow transitions, and beat-matched cuts tailored for maximum audience retention.",
    role: "Lead Editor & Sound Designer",
    toolsUsed: ["Premiere Pro", "After Effects", "Audition"],
    duration: "00:45",
    aspectRatio: "9:16",
    thumbnailUrl: "",
    videoUrl: "",
    featured: true
  },
  {
    id: "edit-2",
    title: "S-Log3 to Rec.709 Color Grade & LUT Breakdown",
    category: "Color Grading & VFX",
    type: "comparison",
    description: "Interactive before-and-after split view showcasing flat camera log footage converted to a rich, cinematic film-look with skin-tone protection and custom contrast curves.",
    role: "Colorist & Post-Production Specialist",
    toolsUsed: ["DaVinci Resolve", "Color Wheels", "Film Emulation"],
    duration: "Interactive Split",
    aspectRatio: "16:9",
    thumbnailUrl: "",
    beforeAfter: {
      beforeImage: "/images/log-before.svg",
      afterImage: "/images/graded-after.svg",
      beforeLabel: "RAW Log / Flat Profile",
      afterLabel: "Color Graded (Film Curve)"
    },
    featured: true
  },
  {
    id: "edit-3",
    title: "College Tech Fest Promo & Teaser",
    category: "Commercial & Promos",
    type: "video",
    description: "Official promotional trailer created for campus tech symposium. Featuring 3D camera tracking, glowing vector titles, bass-heavy glitch transitions, and cinematic pacing.",
    role: "Director of Editing & Motion Graphics",
    toolsUsed: ["After Effects", "Premiere Pro", "Photoshop"],
    duration: "01:20",
    aspectRatio: "16:9",
    thumbnailUrl: "",
    videoUrl: "",
    featured: true
  },
  {
    id: "edit-4",
    title: "Documentary Narrative Sequence",
    category: "Narrative & YouTube",
    type: "video",
    description: "Subtle, story-driven documentary sequence emphasizing voiceover clarity, ambient room tone, archival photograph animations, and emotional pacing.",
    role: "Story Editor & Colorist",
    toolsUsed: ["Premiere Pro", "DaVinci Resolve"],
    duration: "03:15",
    aspectRatio: "16:9",
    thumbnailUrl: "",
    videoUrl: "",
    featured: false
  },
  {
    id: "edit-5",
    title: "Event Keynote Poster & Cover Art",
    category: "Posters & Thumbnails",
    type: "poster",
    description: "Typography-forward event banner and thumbnail design with composite lighting, depth maps, and bold branding aesthetics.",
    role: "Visual Designer & Art Director",
    toolsUsed: ["Photoshop", "Lightroom", "Illustrator"],
    aspectRatio: "4:5",
    thumbnailUrl: "",
    featured: false
  },
  {
    id: "edit-6",
    title: "Visual FX Cleanup & Object Removal",
    category: "Color Grading & VFX",
    type: "comparison",
    description: "Planar tracking and clean plate painting to remove unwanted rig elements and power lines from outdoor footage, seamlessly blending lighting and grain.",
    role: "VFX Compositor",
    toolsUsed: ["After Effects", "Mocha Pro", "Photoshop"],
    aspectRatio: "16:9",
    thumbnailUrl: "",
    beforeAfter: {
      beforeImage: "/images/log-before.svg",
      afterImage: "/images/graded-after.svg",
      beforeLabel: "Raw Plate with Distractions",
      afterLabel: "VFX Cleaned Plate & Grain Matched"
    },
    featured: false
  }
];

export const technicalProjects: TechnicalProject[] = [
  {
    id: "tech-1",
    title: "Business Analytics & Resource Dashboard",
    tagline: "Enterprise workflow tracker designed for CSBS operational efficiency",
    description: "A responsive full-stack analytics portal engineered to monitor organizational metrics, resource allocations, and real-time operational status with interactive visualizations.",
    role: "Full-Stack Architect & Frontend Lead",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Chart.js"],
    githubUrl: "https://github.com/your-username/business-analytics-dashboard",
    liveUrl: "https://analytics-demo.example.com",
    highlights: [
      "Built dynamic financial & operational data tables with instant filtering",
      "Integrated modular charting modules for business KPI tracking",
      "Optimized for responsive mobile & desktop execution"
    ],
    category: "Systems & CSBS",
    featured: true,
    timecodeBadge: "CODE 00:14:32:00"
  },
  {
    id: "tech-2",
    title: "Studio Timeline Video Metadata Inspector",
    tagline: "Web tool for video editors to calculate timecodes, EDL cuts, and aspect ratios",
    description: "A lightweight utility for creative editors to parse video duration, calculate frame drops, convert between 24/29.97/60 fps timecodes, and export marker cues.",
    role: "Solo Creator & Developer",
    technologies: ["TypeScript", "Web Audio API", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/your-username/studio-timeline-inspector",
    liveUrl: "https://timeline-inspector.example.com",
    highlights: [
      "Drop-frame and non-drop-frame SMPTE timecode math engine",
      "Interactive waveform generator using HTML5 Canvas",
      "Zero-latency client-side calculations with local storage presets"
    ],
    category: "Full Stack",
    featured: true,
    timecodeBadge: "CODE 00:28:11:15"
  },
  {
    id: "tech-3",
    title: "Algorithm Visualizer & Complexity Comparator",
    tagline: "Interactive visualization tool for CSBS computer science concepts",
    description: "Visual explanation tool demonstrating sorting algorithms, graph traversals, and dynamic programming approaches with step-by-step playback controls and time complexity benchmarks.",
    role: "Developer",
    technologies: ["JavaScript (ES6+)", "CSS Animations", "HTML5 Canvas"],
    githubUrl: "https://github.com/your-username/algorithm-visualizer",
    liveUrl: "https://algo-visualizer.example.com",
    highlights: [
      "Visual step-by-step trace of Merge Sort, Quick Sort, and Dijkstra",
      "Adjustable execution speed with play, pause, and scrubber controls",
      "Integrated Big-O time and space complexity comparison panels"
    ],
    category: "Algorithms",
    featured: false,
    timecodeBadge: "CODE 00:41:09:02"
  },
  {
    id: "tech-4",
    title: "Campus Event Portal & Registration Engine",
    tagline: "Web management system for college technical events and symposiums",
    description: "Streamlined registration portal designed for college symposiums with instant QR ticket generation, participant verification, and real-time attendance tracking.",
    role: "Frontend Engineer & UI Designer",
    technologies: ["React", "Tailwind CSS", "Firebase / REST API"],
    githubUrl: "https://github.com/your-username/campus-event-portal",
    liveUrl: "https://campus-events.example.com",
    highlights: [
      "Engineered automated confirmation email trigger with attendance QR",
      "Responsive form with client-side validation and duplicate-entry prevention",
      "Modern dark-mode UI with accessibility compliance"
    ],
    category: "Frontend UI",
    featured: false,
    timecodeBadge: "CODE 00:55:40:18"
  }
];


export const skillGroups: SkillGroup[] = [
  {
    category: "Graphic Design & Creative Tools",
    subtitle: "Visual creativity, graphic design, video editing, and digital content creation",
    skills: [
      {
        name: "Graphic Design",
        level: "Advanced",
        tag: "Design",
        description: "Creating professional posters, banners, social media creatives, and digital designs."
      },
      {
        name: "Adobe Photoshop",
        level: "Proficient",
        tag: "Image Editing",
        description: "Photo manipulation, background editing, retouching, and creative compositions."
      },
      {
        name: "Canva",
        level: "Advanced",
        tag: "Design Tool",
        description: "Designing presentations, posters, certificates, and social media graphics."
      },
      {
        name: "Adobe Premiere Pro",
        level: "Proficient",
        tag: "Video Editing",
        description: "Video editing, transitions, audio synchronization, and storytelling."
      },
      {
        name: "Adobe After Effects",
        level: "Proficient",
        tag: "Motion Graphics",
        description: "Creating motion graphics, text animations, and visual effects."
      },
      {
        name: "DaVinci Resolve",
        level: "Proficient",
        tag: "Color Grading",
        description: "Video color correction, cinematic grading, and visual enhancement."
      },
      {
        name: "Figma",
        level: "Proficient",
        tag: "UI/UX Design",
        description: "Creating wireframes, prototypes, and user-friendly interface designs."
      }
    ]
  },
  {
    category: "Programming & Web Development",
    subtitle: "Programming languages and technologies used to build modern applications",
    skills: [
      {
        name: "Java Programming",
        level: "Intermediate",
        tag: "Programming",
        description: "Understanding object-oriented programming and developing Java applications."
      },
      {
        name: "Python Programming",
        level: "Intermediate",
        tag: "Programming",
        description: "Writing Python programs, implementing logic, and solving problems."
      },
      {
        name: "C Programming",
        level: "Core",
        tag: "Programming",
        description: "Understanding programming fundamentals, control structures, and functions."
      },
      {
        name: "HTML5 & CSS3",
        level: "Proficient",
        tag: "Frontend",
        description: "Building structured, responsive, and visually appealing web pages."
      },
      {
        name: "JavaScript",
        level: "Intermediate",
        tag: "Frontend",
        description: "Adding interactive functionality and dynamic behavior to websites."
      },
      {
        name: "React & TypeScript",
        level: "Intermediate",
        tag: "Web Development",
        description: "Building reusable components and modern frontend applications."
      },
      {
        name: "Bootstrap",
        level: "Proficient",
        tag: "UI Framework",
        description: "Creating responsive layouts using reusable UI components."
      }
    ]
  },
  {
    category: "Technical Skills & Developer Tools",
    subtitle: "Computer science fundamentals, databases, and development workflow",
    skills: [
      {
        name: "Data Structures & Algorithms",
        level: "Core",
        tag: "CS Fundamentals",
        description: "Understanding arrays, linked lists, sorting, searching, and problem-solving techniques."
      },
      {
        name: "Database Management & SQL",
        level: "Intermediate",
        tag: "Database",
        description: "Working with relational databases, SQL queries, and data management."
      },
      {
        name: "Git & GitHub",
        level: "Proficient",
        tag: "Version Control",
        description: "Managing source code, repositories, commits, and project collaboration."
      },
      {
        name: "Visual Studio Code",
        level: "Proficient",
        tag: "Development Tool",
        description: "Using VS Code for programming, debugging, and web development."
      },
      {
        name: "Business Analytics",
        level: "Core",
        tag: "CSBS",
        description: "Understanding business data, analytical concepts, and information systems."
      }
    ]
  }
];


export const certificates: Certificate[] = [
  {
    id: "cert-1",
    title: "Mastering Cinematic Video Editing & Storytelling",
    issuer: "Creative Production Academy / Masterclass",
    issueDate: "2024",
    category: "Editing & Creative",
    isTopHighlight: true,
    credentialId: "EDIT-PRO-2024-0891",
    verificationUrl: "https://example.com/verify-certificate-editing",
    skillsCovered: ["Premiere Pro", "Pacing & Rhythm", "Sound Design", "Keyframing"],
    description: "Comprehensive certification covering advanced non-linear editing techniques, narrative pacing, multi-track audio engineering, and dynamic transitions.",
    imagePlaceholder: ""
  },
  {
    id: "cert-2",
    title: "Color Grading in DaVinci Resolve — Color Science & LUTs",
    issuer: "Blackmagic Design Certified Trainer / Video Institute",
    issueDate: "2024",
    category: "Editing & Creative",
    isTopHighlight: true,
    credentialId: "DVR-COLOR-7721",
    verificationUrl: "https://example.com/verify-color-grading",
    skillsCovered: ["DaVinci Resolve", "Color Wheels", "LUT Calibration", "Rec.709 / Log"],
    description: "In-depth training on node-based color correction, color match calibration, skin-tone isolation, curve adjustments, and ACES color pipelines.",
    imagePlaceholder: ""
  },
  {
    id: "cert-3",
    title: "Full-Stack Web Development & Modern Architecture",
    issuer: "Coursera / Meta / Infosys Springboard",
    issueDate: "2023",
    category: "Technical & CSBS",
    isTopHighlight: true,
    credentialId: "FS-DEV-382910",
    verificationUrl: "https://example.com/verify-fullstack",
    skillsCovered: ["React", "JavaScript ES6+", "HTML5/CSS3", "RESTful APIs"],
    description: "Certification demonstrating practical proficiency in building responsive web applications, component architecture, and modern JavaScript toolchains.",
    imagePlaceholder: ""
  },
  {
    id: "cert-4",
    title: "Data Structures & Algorithms Proficiency",
    issuer: "NPTEL / IIT Kharagpur / HackerRank",
    issueDate: "2023",
    category: "Technical & CSBS",
    isTopHighlight: true,
    credentialId: "NPTEL-CS-8921",
    verificationUrl: "https://example.com/verify-dsa",
    skillsCovered: ["Data Structures", "Algorithm Analysis", "Complexity (Big-O)", "C++ / Python"],
    description: "Verified academic certification in fundamental data structures, memory management, sorting, searching, and algorithmic optimization.",
    imagePlaceholder: ""
  },
  {
    id: "cert-5",
    title: "Business Process Management & Systems Analytics",
    issuer: "TCS / Ramco Institute of Technology Academic Curriculum",
    issueDate: "2024",
    category: "Academic & College",
    isTopHighlight: true,
    credentialId: "CSBS-RIT-2024-042",
    verificationUrl: "https://example.com/verify-csbs",
    skillsCovered: ["Enterprise Systems", "Business Analytics", "Workflow Optimization", "IT Strategy"],
    description: "Specialized coursework and project completion evaluating IT infrastructure integration within modern business operational models.",
    imagePlaceholder: ""
  },
  {
    id: "cert-6",
    title: "Motion Design & Kinetic Typography Workshop",
    issuer: "National Level Design Fest / Symposium Workshop",
    issueDate: "2024",
    category: "Workshops & Hackathons",
    isTopHighlight: true,
    credentialId: "WORKSHOP-MOTION-901",
    verificationUrl: "",
    skillsCovered: ["After Effects", "Kinetic Typography", "Easing Curves", "Audio Sync"],
    description: "Hands-on intensive workshop exploring speed graph manipulation, spatial interpolation, and rhythmic typographic animation.",
    imagePlaceholder: ""
  }
];

export const photoGallery: GalleryPhoto[] = [
  {
    id: "photo-1",
    title: "Creative Editing Suite & Workstation",
    caption: "At the editing console: reviewing timeline cuts, dual monitor setup, and audio meters.",
    date: "2024",
    category: "Studio & Workspace",
    aspectRatio: "landscape",
    placeholderUrl: ""
  },
  {
    id: "photo-2",
    title: "Ramco Institute of Technology Campus Life",
    caption: "Academic moments, collaborative project sessions, and symposium memories at RIT.",
    date: "2024",
    category: "Campus & Education",
    aspectRatio: "landscape",
    placeholderUrl: ""
  },
  {
    id: "photo-3",
    title: "On-Set Production & Camera Footage Review",
    caption: "Working behind the scenes: monitoring framing, lighting setup, and video logging.",
    date: "2024",
    category: "Production & BTS",
    aspectRatio: "portrait",
    placeholderUrl: ""
  },
  {
    id: "photo-4",
    title: "Tech Fest & Symposium Hackathon",
    caption: "Representing CSBS at national symposium events and coding challenges.",
    date: "2023",
    category: "Tech Events",
    aspectRatio: "square",
    placeholderUrl: ""
  },
  {
    id: "photo-5",
    title: "Creative Team Collaboration",
    caption: "Brainstorming storyboards, pacing breakdowns, and post-production workflows.",
    date: "2024",
    category: "Creative Sessions",
    aspectRatio: "landscape",
    placeholderUrl: ""
  },
  {
    id: "photo-6",
    title: "Graduation & Academic Milestone",
    caption: "Celebrations with peers and faculty at Ramco Institute of Technology.",
    date: "2024",
    category: "Milestones",
    aspectRatio: "portrait",
    placeholderUrl: ""
  }
];
