export type LocalizedText = {
  id: string;
  en: string;
};

export type ProjectItem = {
  year: string;
  category: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  background: LocalizedText;
  goal: LocalizedText;
  /** Job title on the project, e.g. "Back-End Developer". */
  position: string;
  /** What you did, in your own words. */
  role: LocalizedText;
  tools: string[];
  result: LocalizedText;
  image: string;
  link?: string;
};

export type SkillCategory = {
  title: LocalizedText;
  /** "list" shows a row with a level meter, "chips" shows compact tags. */
  display?: "list" | "chips";
  items: { name: LocalizedText; level: LocalizedText }[];
};

export const profile = {
  name: "Ida Bagus Gede Upadana Manuaba",
  program: {
    id: "Program Studi Teknologi Informasi",
    en: "Information Technology Program",
  } as LocalizedText,
  location: "Bali, Indonesia",
  availability: {
    id: "Terbuka untuk peluang magang & kolaborasi",
    en: "Open to internships & collaboration",
  } as LocalizedText,
  roles: ["pengembang", "desainer", "pelajar", "pemecah masalah"],
  rolesEn: ["developer", "designer", "learner", "problem solver"],
  bio: {
    id: "Saya adalah mahasiswa Teknologi Informasi yang teliti dan memiliki minat besar terhadap teknologi serta inovasi digital, khususnya dalam pengembangan aplikasi web. Mampu menganalisis masalah dan bekerja sama dalam tim, serta memiliki kemauan untuk terus belajar dan beradaptasi dengan teknologi baru.",
    en: "I'm a detail-oriented Information Technology student with a strong interest in technology and digital innovation, especially in web application development. Able to analyze problems and work collaboratively in team environments with a willingness to learn and adapt to new technologies.",
  } as LocalizedText,
  interests: {
    id: "Pengembangan web, administrasi server & jaringan, dan desain antarmuka (UI/UX).",
    en: "Web development, server & network administration, and UI/UX design.",
  } as LocalizedText,
  careerGoal: {
    id: "Bercita-cita menjadi Software Engineer / Product Designer yang membangun produk berdampak bagi banyak orang, sembari terus belajar teknologi baru.",
    en: "Aspiring to become a Software Engineer / Product Designer building products that matter, while continuously learning new technologies.",
  } as LocalizedText,
  photo: "/images/profile.png",
  email: "gusdeupadana16@gmail.com",
  whatsapp: "https://wa.me/6281339165838",
  linkedin: "https://linkedin.com/in/bagusupadana",
  github: "https://github.com/bagusupadana",
  instagram: "https://instagram.com/bagusupadana",
  telegram: "https://t.me/bagusupadana",
};

export const aboutFacts: LocalizedText[] = [
  { id: "Teknologi Informasi", en: "Information Technology" },
  { id: "Mahasiswa Aktif", en: "Active Student" },
  { id: "ID / EN / FR / CN", en: "ID / EN / FR / CN" },
  { id: "Berbasis di Bali", en: "Based in Bali" },
];

export const projects: ProjectItem[] = [
  {
    year: "2025",
    category: { id: "Aplikasi Web", en: "Web Application" },
    title: { id: "Book2Stay", en: "Book2Stay" },
    summary: {
      id: "Web untuk mencari kamar penginapan dan memesannya secara online.",
      en: "A website where guests search for rooms and book them online.",
    },
    background: {
      id: "Tugas mata kuliah Aplikasi Berbasis Platform. Banyak penginapan kecil masih mencatat booking secara manual, jadi pemilik dan tamu sama-sama repot.",
      en: "A project for the Platform-Based Application course. Plenty of small guesthouses still take bookings by hand, which costs owners and guests time.",
    },
    goal: {
      id: "Tamu bisa mencari kamar dan booking online. Pemilik bisa mengelola data kamar dari satu tempat.",
      en: "Guests find a room and book it online. Owners manage their room data in one place.",
    },
    position: "Back-End Developer",
    role: {
      id: "Saya menulis logika sistem, mengelola data kamar dan reservasi, lalu menghubungkan front-end dengan database.",
      en: "I wrote the system logic, handled room and reservation data, and connected the front-end to the database.",
    },
    tools: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    result: {
      id: "Tamu bisa melihat info kamar dan memesan langsung dari web. Pemilik mengelola data penginapan tanpa catatan manual.",
      en: "Guests check room details and book straight from the site. Owners manage their listings without paper records.",
    },
    image: "/images/projects/project-1.png",
  },
  {
    year: "2025",
    category: { id: "Administrasi Server & Jaringan", en: "Server & Network Administration" },
    title: { id: "BoreHouse", en: "BoreHouse" },
    summary: {
      id: "Aplikasi web untuk mencatat stok barang warung secara digital.",
      en: "A web app that lets small shops record their stock digitally.",
    },
    background: {
      id: "Tugas mata kuliah Integrasi & Pemeliharaan Sistem. Banyak warung masih mencatat stok di buku, sehingga hitungan sering salah dan stok susah dipantau.",
      en: "A project for the Integration & System Maintenance course. Many small shops still track stock in a notebook, so counts go wrong and owners lose track.",
    },
    goal: {
      id: "Pemilik warung bisa mengecek dan memperbarui stok dari komputer maupun HP.",
      en: "Shop owners check and update their stock from a computer or a phone.",
    },
    position: "Network Engineer",
    role: {
      id: "Saya merancang arsitektur client-server, mengonfigurasi jaringan, dan menyiapkan akses cloud.",
      en: "I designed the client-server setup, configured the network, and set up cloud access.",
    },
    tools: ["PHP", "MySQL", "Ubuntu Server", "Ngrok"],
    result: {
      id: "Pemilik bisa mengecek stok dari desktop atau HP, dan pencatatan jadi lebih cepat.",
      en: "Owners check stock from a desktop or a phone, and recording it takes less time.",
    },
    image: "/images/projects/project-2.png",
  },
  {
    year: "2025",
    category: { id: "UI/UX Design", en: "UI/UX Design" },
    title: { id: "Sinar Catering Real Food", en: "Sinar Catering Real Food" },
    summary: {
      id: "Desain aplikasi untuk mengatur pola makan dan mencatat nutrisi harian, dibuat dari studi kasus.",
      en: "An app design for planning healthy meals and logging daily nutrition, based on a case study.",
    },
    background: {
      id: "Tugas mata kuliah Kewirausahaan Teknologi. Banyak orang susah makan teratur dan tidak tahu berapa nutrisi yang dibutuhkan tubuhnya.",
      en: "A project for the Technology Entrepreneurship course. A lot of people struggle to eat on a schedule and don't know how much nutrition their body needs.",
    },
    goal: {
      id: "Pengguna bisa mengatur menu sehat dan melihat asupan nutrisi hariannya dalam sekali lihat.",
      en: "Users plan healthy meals and see their daily intake at a glance.",
    },
    position: "UI/UX Designer",
    role: {
      id: "Saya mengerjakan analisis kebutuhan, desain antarmuka, prototype, dan evaluasi desain terhadap kebutuhan pengguna.",
      en: "I did the needs analysis, interface design, and prototype, then reviewed the design against user needs.",
    },
    tools: ["Canva", "Coolors", "Fontpair", "Freepik"],
    result: {
      id: "Desain aplikasi yang membantu pengguna memantau dan mengatur pola makan sehari-hari.",
      en: "An app design that helps users track and plan what they eat each day.",
    },
    image: "/images/projects/project-3.png",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: { id: "Technical Skill", en: "Technical Skill" },
    items: [
      { name: { id: "Pengembangan Web", en: "Web Development" }, level: { id: "mahir", en: "strong" } },
      { name: { id: "Pengembangan Aplikasi", en: "Application Development" }, level: { id: "mahir", en: "strong" } },
      { name: { id: "Analisis Sistem", en: "System Analysis" }, level: { id: "menengah", en: "intermediate" } },
      { name: { id: "Manajemen Basis Data", en: "Database Management" }, level: { id: "mahir", en: "strong" } },
      { name: { id: "Administrasi Server & Jaringan", en: "Server & Network Administration" }, level: { id: "menengah", en: "intermediate" } },
      { name: { id: "Desain UI/UX", en: "UI/UX Design" }, level: { id: "mahir", en: "strong" } },
      { name: { id: "Desain Sistem UI/UX", en: "UI/UX System Design" }, level: { id: "menengah", en: "intermediate" } },
      { name: { id: "Analisis Kebutuhan", en: "Requirement Analysis" }, level: { id: "menengah", en: "intermediate" } },
      { name: { id: "Pengumpulan Informasi", en: "Information Gathering" }, level: { id: "menengah", en: "intermediate" } },
      { name: { id: "Analisis Bisnis Dasar", en: "Basic Business Analysis" }, level: { id: "dasar", en: "basic" } },
    ],
  },
  {
    title: { id: "Soft Skill", en: "Soft Skill" },
    items: [
      { name: { id: "Pemecahan Masalah", en: "Problem Solving" }, level: { id: "kuat", en: "strong" } },
      { name: { id: "Berpikir Analitis & Kritis", en: "Analytical & Critical Thinking" }, level: { id: "kuat", en: "strong" } },
      { name: { id: "Perencanaan Proyek", en: "Project Planning" }, level: { id: "menengah", en: "intermediate" } },
      { name: { id: "Kolaborasi Tim", en: "Team Collaboration" }, level: { id: "kuat", en: "strong" } },
      { name: { id: "Komunikasi & Presentasi", en: "Communication & Presentation" }, level: { id: "kuat", en: "strong" } },
      { name: { id: "Manajemen Waktu", en: "Time Management" }, level: { id: "kuat", en: "strong" } },
      { name: { id: "Adaptabilitas", en: "Adaptability" }, level: { id: "kuat", en: "strong" } },
    ],
  },
  {
    title: { id: "Bahasa Pemrograman", en: "Programming Languages" },
    display: "chips",
    items: [
      { name: { id: "PHP", en: "PHP" }, level: { id: "mahir", en: "strong" } },
      { name: { id: "HTML", en: "HTML" }, level: { id: "mahir", en: "strong" } },
      { name: { id: "CSS", en: "CSS" }, level: { id: "mahir", en: "strong" } },
      { name: { id: "JavaScript", en: "JavaScript" }, level: { id: "mahir", en: "strong" } },
      { name: { id: "TypeScript", en: "TypeScript" }, level: { id: "menengah", en: "intermediate" } },
      { name: { id: "SQL", en: "SQL" }, level: { id: "mahir", en: "strong" } },
      { name: { id: "Python", en: "Python" }, level: { id: "menengah", en: "intermediate" } },
      { name: { id: "Java", en: "Java" }, level: { id: "menengah", en: "intermediate" } },
      { name: { id: "Kotlin", en: "Kotlin" }, level: { id: "dasar", en: "basic" } },
      { name: { id: "C++", en: "C++" }, level: { id: "dasar", en: "basic" } },
    ],
  },
  {
    title: { id: "Software / Tools", en: "Software / Tools" },
    display: "chips",
    items: [
    { name: { id: "Visual Studio Code", en: "Visual Studio Code" }, level: { id: "harian", en: "daily" } },
    { name: { id: "Git & GitHub", en: "Git & GitHub" }, level: { id: "harian", en: "daily" } },
    { name: { id: "XAMPP / Laragon", en: "XAMPP / Laragon" }, level: { id: "mahir", en: "strong" } },
    { name: { id: "Postman", en: "Postman" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "Apidog", en: "Apidog" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "Chrome DevTools", en: "Chrome DevTools" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "Figma", en: "Figma" }, level: { id: "mahir", en: "strong" } },
    { name: { id: "Canva", en: "Canva" }, level: { id: "mahir", en: "strong" } },
    { name: { id: "Cisco Packet Tracer", en: "Cisco Packet Tracer" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "GNS3", en: "GNS3" }, level: { id: "dasar", en: "basic" } },
    { name: { id: "VirtualBox / VMware", en: "VirtualBox / VMware" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "Ngrok", en: "Ngrok" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "Wireshark", en: "Wireshark" }, level: { id: "dasar", en: "basic" } },
    { name: { id: "SQL Server Management Studio", en: "SQL Server Management Studio" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "phpMyAdmin", en: "phpMyAdmin" }, level: { id: "mahir", en: "strong" } },
    { name: { id: "MySQL Workbench", en: "MySQL Workbench" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "Apache NetBeans IDE", en: "Apache NetBeans IDE" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "Android Studio", en: "Android Studio" }, level: { id: "menengah", en: "intermediate" } },
    { name: { id: "Microsoft Office 365", en: "Microsoft Office 365" }, level: { id: "harian", en: "daily" } },
    { name: { id: "Google Workspace", en: "Google Workspace" }, level: { id: "harian", en: "daily" } },
    ],
  },
  {
    title: { id: "Bahasa", en: "Languages" },
    items: [
      { name: { id: "Bahasa Indonesia", en: "Indonesian" }, level: { id: "native", en: "native" } },
      { name: { id: "Bahasa Inggris", en: "English" }, level: { id: "mahir", en: "advanced" } },
      { name: { id: "Bahasa Prancis", en: "French" }, level: { id: "dasar", en: "basic" } },
      { name: { id: "Bahasa Mandarin", en: "Mandarin" }, level: { id: "dasar", en: "basic" } },
    ],
  },
];