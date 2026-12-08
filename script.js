const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const langButtons = document.querySelectorAll(".lang-btn");

const TRANSLATIONS = {
  fr: {
    brand_name: "Rajaa Chellal",
    brand_role: "Étudiante en informatique",
    nav_home: "Accueil",
    nav_about: "À propos",
    nav_skills: "Compétences",
    nav_projects: "Projets",
    nav_contact: "Contact",
    download_cv: "Télécharger mon CV",
    hero_eyebrow: "BIENVENUE SUR MON PORTFOLIO",
    hero_title: "Bonjour, je suis<br><span>Rajaa</span> Chellal",
    hero_subtitle: "Étudiante en informatique",
    hero_role: "Future ingénieure en intelligence artificielle",
    hero_intro: "Passionnée par la technologie, la programmation et le développement logiciel. J’aime apprendre de nouvelles technologies et concevoir des solutions créatives à des problèmes concrets.",
    hero_cta_projects: "Voir mes projets",
    hero_handwritten: "Voir grand<br>Créer mieux",
    skills_eyebrow: "MES COMPÉTENCES",
    skills_title: "Compétences techniques",
    skills_desc: "Technologies et outils étudiés, pratiqués ou utilisés dans mes projets.",
    skills_link: "Mon parcours d’apprentissage",
    learning_eyebrow: "FORMATION EN COURS",
    learning_title: "Je me forme en intelligence artificielle",
    learning_desc: "Je développe actuellement mes connaissances en intelligence artificielle et en apprentissage automatique à travers mes études, mes travaux pratiques et mes projets.",
    tag_ai: "Intelligence artificielle",
    tag_ml: "Apprentissage automatique",
    tag_cl: "Apprentissage continu",
    learning_note: "Formation en cours — ces domaines ne sont pas présentés comme des expertises maîtrisées.",
    about_note: "Coder, apprendre<br>progresser",
    about_eyebrow: "À PROPOS",
    about_title: "Qui suis-je ?",
    about_desc: "Je suis étudiante en informatique à l’Université Abou Bekr Belkaid de Tlemcen. Je m’intéresse au développement logiciel, à la programmation et aux technologies émergentes. Je construis actuellement mes bases en intelligence artificielle et en apprentissage automatique, avec l’ambition de devenir ingénieure en IA.",
    stat_1: "Formation universitaire",
    stat_2: "Projets présentés",
    stat_3: "Envie d’apprendre",
    contact_btn: "Me contacter",
    projects_eyebrow: "MES RÉALISATIONS",
    projects_title: "Projets réalisés",
    projects_desc: "Une sélection de projets universitaires et personnels.",
    projects_github: "Voir mon GitHub",
    proj1_badge: "IA MÉDICALE · FRACTURES",
    proj1_title: "AuraBone",
    proj1_desc: "Application web basée sur l’IA pour détecter et localiser les fractures osseuses.",
    proj1_meta: "Intelligence artificielle · Web",
    proj2_badge: "OBJETS PERDUS",
    proj2_title: "Beacon",
    proj2_desc: "Une plateforme qui aide la communauté universitaire à retrouver les objets perdus.",
    proj2_meta: "Développement web",
    proj3_badge: "COMMANDE PAR GESTES",
    proj3_title: "Gesture Menu",
    proj3_desc: "Une interface de menu de restaurant contrôlée par des gestes de la main.",
    proj3_meta: "Programmation · Interaction",
    projects_note: "Les descriptions pourront être complétées avec les technologies utilisées, des captures d’écran et les liens GitHub.",
    contact_eyebrow: "TRAVAILLONS ENSEMBLE !",
    contact_title: "Un projet ou une opportunité en tête ?",
    contact_desc: "N’hésitez pas à me contacter. Je suis ouverte aux nouvelles opportunités et à l’apprentissage.",
    footer_copy: `© <span id="year"></span> Rajaa Chellal. Tous droits réservés.`,
    footer_made: `Conçu avec <span class="heart">♥</span>`,
    bot_title: "Assistant Rajaa",
    bot_sub: "Questions rapides",
    bot_placeholder: "Posez une question...",
    q_projects: "Projets",
    q_skills: "Compétences",
    q_cv: "CV",
    q_contact: "Contact",
    bot_hello: "Bonjour ! Comment puis-je vous aider concernant le portfolio de Rajaa ?",
    bot_reply_greet: "Bonjour ! Bienvenue sur le portfolio de Rajaa Chellal. Posez-moi une question sur ses projets, ses compétences, son CV ou son contact !",
    bot_reply_projects: "Projets présentés : AuraBone (détection de fractures par IA), Beacon (objets perdus) et Gesture Menu (commande par gestes).",
    bot_reply_skills: "Compétences : Python, C, Java, PHP, HTML, CSS, JavaScript, Flutter, Dart, Git, GitHub, LaTeX, Linux, SQL et Microsoft Office, avec une formation en cours en IA/ML.",
    bot_reply_cv: "Le CV de Rajaa (documents/CV.pdf) est directement intégré dans le site : cliquez sur « Télécharger mon CV » pour l'obtenir.",
    bot_reply_contact: "Vous pouvez contacter Rajaa par e-mail à rajaa.chellal@univ-tlemcen.dz ou sur GitHub (MRajaa20).",
    bot_reply_default: "Je peux vous renseigner sur les projets, les compétences, le CV ou le contact de Rajaa."
  },
  en: {
    brand_name: "Rajaa Chellal",
    brand_role: "Computer Science Student",
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",
    download_cv: "Download my CV",
    hero_eyebrow: "WELCOME TO MY PORTFOLIO",
    hero_title: "Hello, I am<br><span>Rajaa</span> Chellal",
    hero_subtitle: "Computer Science Student",
    hero_role: "Future Artificial Intelligence Engineer",
    hero_intro: "Passionate about technology, programming and software development. I enjoy learning new technologies and building creative solutions to real-world problems.",
    hero_cta_projects: "View my projects",
    hero_handwritten: "Dream big<br>Create better",
    skills_eyebrow: "MY SKILLS",
    skills_title: "Technical Skills",
    skills_desc: "Technologies and tools studied, practiced, or used in my projects.",
    skills_link: "My learning journey",
    learning_eyebrow: "CURRENT TRAINING",
    learning_title: "I am training in Artificial Intelligence",
    learning_desc: "I am currently developing my knowledge in Artificial Intelligence and Machine Learning through my studies, practical labs, and projects.",
    tag_ai: "Artificial Intelligence",
    tag_ml: "Machine Learning",
    tag_cl: "Continuous Learning",
    learning_note: "Ongoing training — these fields are not presented as mastered expertise.",
    about_note: "Code, learn<br>and grow",
    about_eyebrow: "ABOUT",
    about_title: "Who am I?",
    about_desc: "I am a computer science student at Abou Bekr Belkaid University of Tlemcen. I am interested in software development, programming, and emerging technologies. I am currently building my foundations in Artificial Intelligence and Machine Learning, with the ambition of becoming an AI Engineer.",
    stat_1: "University Education",
    stat_2: "Featured Projects",
    stat_3: "Eagerness to Learn",
    contact_btn: "Contact me",
    projects_eyebrow: "MY WORK",
    projects_title: "Completed Projects",
    projects_desc: "A selection of academic and personal projects.",
    projects_github: "View my GitHub",
    proj1_badge: "MEDICAL AI · FRACTURES",
    proj1_title: "AuraBone",
    proj1_desc: "AI-based web application to detect and localize bone fractures.",
    proj1_meta: "Artificial Intelligence · Web",
    proj2_badge: "LOST & FOUND",
    proj2_title: "Beacon",
    proj2_desc: "A platform that helps the university community find lost items.",
    proj2_meta: "Web Development",
    proj3_badge: "GESTURE CONTROL",
    proj3_title: "Gesture Menu",
    proj3_desc: "A restaurant menu interface controlled by hand gestures.",
    proj3_meta: "Programming · Interaction",
    projects_note: "Descriptions can be expanded with technologies used, screenshots, and GitHub links.",
    contact_eyebrow: "LET'S WORK TOGETHER!",
    contact_title: "Have a project or opportunity in mind?",
    contact_desc: "Feel free to reach out. I am open to new opportunities and continuous learning.",
    footer_copy: `© <span id="year"></span> Rajaa Chellal. All rights reserved.`,
    footer_made: `Made with <span class="heart">♥</span>`,
    bot_title: "Rajaa Assistant",
    bot_sub: "Quick questions",
    bot_placeholder: "Ask a question...",
    q_projects: "Projects",
    q_skills: "Skills",
    q_cv: "CV",
    q_contact: "Contact",
    bot_hello: "Hello! How can I help you with Rajaa's portfolio?",
    bot_reply_greet: "Hi there! Welcome to Rajaa Chellal's portfolio. Ask me about her projects, skills, CV, or contact details!",
    bot_reply_projects: "Featured projects: AuraBone (AI bone fracture detection), Beacon (campus lost & found platform), and Gesture Menu (hand-gesture restaurant menu).",
    bot_reply_skills: "Skills: Python, C, Java, PHP, HTML, CSS, JavaScript, Flutter, Dart, Git, GitHub, LaTeX, Linux, SQL, and Microsoft Office, plus ongoing AI/ML training.",
    bot_reply_cv: "Rajaa's CV (documents/CV.pdf) is permanently built into the site—just click 'Download my CV' anytime.",
    bot_reply_contact: "You can contact Rajaa via email at rajaa.chellal@univ-tlemcen.dz or visit her GitHub (MRajaa20).",
    bot_reply_default: "I can tell you about Rajaa's projects, technical skills, CV, or contact info."
  },
  ar: {
    brand_name: "رجاء شلال",
    brand_role: "طالبة في الإعلام الآلي",
    nav_home: "الرئيسية",
    nav_about: "نبذة عني",
    nav_skills: "المهارات",
    nav_projects: "المشاريع",
    nav_contact: "تواصل معي",
    download_cv: "تحميل السيرة الذاتية",
    hero_eyebrow: "مرحباً بكم في ملف أعمالي",
    hero_title: "مرحباً، أنا<br><span>رجاء</span> شلال",
    hero_subtitle: "طالبة في الإعلام الآلي",
    hero_role: "مهندسة مستقبلية في الذكاء الاصطناعي",
    hero_intro: "شغوفة بالتكنولوجيا والبرمجة وتطوير البرمجيات، أستمتع بتعلم التقنيات الجديدة وبناء حلول إبداعية لمشكلات واقعية.",
    hero_cta_projects: "عرض مشاريعي",
    hero_handwritten: "اطمح للكبير<br>وابدع الأفضل",
    skills_eyebrow: "مهاراتي",
    skills_title: "المهارات التقنية",
    skills_desc: "التقنيات والأدوات التي درستها أو طبقتها أو استخدمتها في مشاريعي.",
    skills_link: "مساري التعلمي",
    learning_eyebrow: "تكوين قيد التطوير",
    learning_title: "أطوّر نفسي في الذكاء الاصطناعي",
    learning_desc: "أعمل حالياً على بناء معارفي في الذكاء الاصطناعي وتعلم الآلة من خلال الدراسة والتمارين التطبيقية والمشاريع.",
    tag_ai: "الذكاء الاصطناعي",
    tag_ml: "تعلم الآلة",
    tag_cl: "التعلم المستمر",
    learning_note: "تكوين قيد التطوير — هذه المجالات لا تُعرض كخبرة متقنة بالكامل.",
    about_note: "برمج، تعلّم<br>وتقدّم",
    about_eyebrow: "نبذة عني",
    about_title: "من أنا؟",
    about_desc: "أنا طالبة في الإعلام الآلي بجامعة أبي بكر بلقايد بتلمسان، مهتمة بتطوير البرمجيات والبرمجة والتقنيات الحديثة، وأطوّر أساساتي في الذكاء الاصطناعي وتعلم الآلة بطموح أن أصبح مهندسة في الذكاء الاصطناعي.",
    stat_1: "تكوين جامعي",
    stat_2: "مشاريع معروضة",
    stat_3: "شغف بالتعلم",
    contact_btn: "تواصل معي",
    projects_eyebrow: "إنجازاتي",
    projects_title: "المشاريع المنجزة",
    projects_desc: "مجموعة مختارة من المشاريع الجامعية والشخصية.",
    projects_github: "عرض حسابي على GitHub",
    proj1_badge: "ذكاء طبي · كسور العظام",
    proj1_title: "AuraBone",
    proj1_desc: "تطبيق ويب يعتمد على الذكاء الاصطناعي للكشف عن كسور العظام وتحديد موقعها.",
    proj1_meta: "ذكاء اصطناعي · ويب",
    proj2_badge: "المفقودات",
    proj2_title: "Beacon",
    proj2_desc: "منصة تساعد المجتمع الجامعي على استعادة الأغراض المفقودة.",
    proj2_meta: "تطوير الويب",
    proj3_badge: "تحكم بالإيماءات",
    proj3_title: "Gesture Menu",
    proj3_desc: "واجهة قائمة مطعم يتم التحكم بها عبر إيماءات اليد.",
    proj3_meta: "برمجة · تفاعل",
    projects_note: "يمكن إثراء الأوصاف لاحقاً بالتقنيات المستخدمة ولقطات الشاشة وروابط GitHub.",
    contact_eyebrow: "لنعمل معاً!",
    contact_title: "هل لديك مشروع أو فرصة في ذهنك؟",
    contact_desc: "لا تتردد في التواصل معي، فأنا منفتحة على الفرص الجديدة والتعلم المستمر.",
    footer_copy: `© <span id="year"></span> رجاء شلال. جميع الحقوق محفوظة.`,
    footer_made: `صُنع بـ <span class="heart">♥</span>`,
    bot_title: "مساعد رجاء",
    bot_sub: "أسئلة سريعة",
    bot_placeholder: "اطرح سؤالاً...",
    q_projects: "المشاريع",
    q_skills: "المهارات",
    q_cv: "السيرة",
    q_contact: "التواصل",
    bot_hello: "مرحباً! كيف يمكنني مساعدتك بخصوص ملف أعمال رجاء؟",
    bot_reply_greet: "أهلاً ومرحباً بك في ملف أعمال رجاء شلال! يمكنك سؤالي عن المشاريع، المهارات، السيرة الذاتية أو معلومات التواصل.",
    bot_reply_projects: "المشاريع المعروضة: AuraBone (كشف الكسور بالذكاء الاصطناعي)، Beacon (المفقودات)، وGesture Menu (التحكم بالإيماءات).",
    bot_reply_skills: "المهارات: Python، C، Java، PHP، HTML، CSS، JavaScript، Flutter، Dart، Git، GitHub، LaTeX، Linux، SQL وMicrosoft Office، مع تكوين في الذكاء الاصطناعي وتعلم الآلة.",
    bot_reply_cv: "السيرة الذاتية لرجاء (documents/CV.pdf) مدمجة مباشرة في الموقع: اضغط على «تحميل السيرة الذاتية» في أي وقت.",
    bot_reply_contact: "يمكنك التواصل مع رجاء عبر البريد الإلكتروني rajaa.chellal@univ-tlemcen.dz أو حساب GitHub (MRajaa20).",
    bot_reply_default: "يمكنني مساعدتك بخصوص مشاريع رجاء، مهاراتها، سيرتها الذاتية أو كيفية التواصل معها."
  }
};

const savedLang = localStorage.getItem("portfolio_lang");
let currentLang = ["fr", "en", "ar"].includes(savedLang) ? savedLang : "fr";

function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function applyLanguage(lang) {
  currentLang = ["fr", "en", "ar"].includes(lang) ? lang : "fr";
  localStorage.setItem("portfolio_lang", currentLang);

  const dict = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.body.dir = currentLang === "ar" ? "rtl" : "ltr";

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  setYear();
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.getAttribute("data-lang"));
  });
});

// Menu mobile
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  });
});

// Mini Chatbot Simple
const chatbotToggle = document.getElementById("chatbotToggle");
const chatbotClose = document.getElementById("chatbotClose");
const chatbotPanel = document.getElementById("chatbotPanel");
const chatbotMessages = document.getElementById("chatbotMessages");
const chatbotForm = document.getElementById("chatbotForm");
const chatbotInput = document.getElementById("chatbotInput");
const chatbotQuick = document.getElementById("chatbotQuick");

function appendChatMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `bot-msg ${sender}`;
  msg.textContent = text;
  chatbotMessages.appendChild(msg);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getBotReply(rawText) {
  const text = rawText.toLowerCase().trim();
  const dict = TRANSLATIONS[currentLang];

  // Salutations (FR / EN / AR)
  const greetings = [
    "hi", "hello", "hey", "good morning", "good evening", "good afternoon",
    "bonjour", "salut", "coucou", "bonsoir",
    "سلام", "السلام عليكم", "مرحبا", "مرحباً", "اهلا", "أهلا", "صباح الخير", "مساء الخير"
  ];
  const isGreeting = greetings.some((g) => text === g || text.startsWith(g + " ") || text.startsWith(g + "!") || text.startsWith(g + ","));
  if (isGreeting) {
    return dict.bot_reply_greet;
  }

  if (text === "projects" || text.includes("projet") || text.includes("project") || text.includes("aurabone") || text.includes("beacon") || text.includes("gesture") || text.includes("مشروع") || text.includes("مشاريع")) {
    return dict.bot_reply_projects;
  }
  if (text === "skills" || text.includes("compétence") || text.includes("competence") || text.includes("skill") || text.includes("python") || text.includes("ia") || text.includes("مهار") || text.includes("برمج")) {
    return dict.bot_reply_skills;
  }
  if (text === "cv" || text.includes("cv") || text.includes("resume") || text.includes("pdf") || text.includes("سيرة")) {
    return dict.bot_reply_cv;
  }
  if (text === "contact" || text.includes("contact") || text.includes("mail") || text.includes("email") || text.includes("github") || text.includes("تواصل") || text.includes("بريد")) {
    return dict.bot_reply_contact;
  }
  return dict.bot_reply_default;
}

function openChatbot() {
  chatbotPanel.hidden = false;
  chatbotToggle.setAttribute("aria-expanded", "true");
  if (chatbotMessages.children.length === 0) {
    appendChatMessage(TRANSLATIONS[currentLang].bot_hello, "assistant");
  }
  chatbotInput.focus();
}

function closeChatbot() {
  chatbotPanel.hidden = true;
  chatbotToggle.setAttribute("aria-expanded", "false");
}

chatbotToggle.addEventListener("click", () => {
  if (chatbotPanel.hidden) {
    openChatbot();
  } else {
    closeChatbot();
  }
});

chatbotClose.addEventListener("click", closeChatbot);

chatbotQuick.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (chatbotPanel.hidden) openChatbot();
    const q = btn.getAttribute("data-q");
    appendChatMessage(btn.textContent, "user");
    appendChatMessage(getBotReply(q), "assistant");
  });
});

chatbotForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = chatbotInput.value.trim();
  if (!value) return;
  appendChatMessage(value, "user");
  appendChatMessage(getBotReply(value), "assistant");
  chatbotInput.value = "";
});

// Initialisation
setYear();
applyLanguage(currentLang);
