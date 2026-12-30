(() => {
  const DRAFT_KEY = "sira-cv-draft-v2";
  const DESIGN_KEY = "sira-design-v2";
  const PHOTO_KEY = "sira-photo";
  const LANG_KEY = "sira-language";

  // 8 curated color palettes for the SINGLE unified template
  const COLOR_PALETTES = [
    {
      id: "teal",
      name: { ar: "فيروزي داكن", en: "Deep Teal" },
      primary: "#0f4c5c",
      heading: "#132a33",
      text: "#37444d",
      bg: "#ffffff"
    },
    {
      id: "royal",
      name: { ar: "أزرق ملكي", en: "Royal Blue" },
      primary: "#1e4fa3",
      heading: "#14223d",
      text: "#374151",
      bg: "#ffffff"
    },
    {
      id: "emerald",
      name: { ar: "زمردي هادئ", en: "Emerald Sage" },
      primary: "#1f6f5c",
      heading: "#132a24",
      text: "#3a4642",
      bg: "#fffdfa"
    },
    {
      id: "charcoal",
      name: { ar: "فحمي كلاسيكي", en: "Classic Charcoal" },
      primary: "#334155",
      heading: "#0f172a",
      text: "#334155",
      bg: "#ffffff"
    },
    {
      id: "burgundy",
      name: { ar: "عنابي أنيق", en: "Burgundy Wine" },
      primary: "#7c2d3f",
      heading: "#2c151b",
      text: "#44363a",
      bg: "#fffdfb"
    },
    {
      id: "terracotta",
      name: { ar: "طيني دافئ", en: "Warm Terracotta" },
      primary: "#b85334",
      heading: "#2a1c17",
      text: "#4a3d38",
      bg: "#fffcf7"
    },
    {
      id: "navy-gold",
      name: { ar: "كحلي ذهبي", en: "Navy Brass" },
      primary: "#9a7228",
      heading: "#16243d",
      text: "#364152",
      bg: "#ffffff"
    },
    {
      id: "plum",
      name: { ar: "برقوقي عصري", en: "Deep Plum" },
      primary: "#5c3766",
      heading: "#241729",
      text: "#403645",
      bg: "#ffffff"
    }
  ];

  const FONT_STACKS = {
    cairo: '"Cairo", "Plus Jakarta Sans", "Segoe UI", Tahoma, sans-serif',
    ibm: '"IBM Plex Sans Arabic", "Plus Jakarta Sans", "Segoe UI", Tahoma, sans-serif',
    tajawal: '"Tajawal", "Plus Jakarta Sans", "Segoe UI", Tahoma, sans-serif',
    readex: '"Readex Pro", "Plus Jakarta Sans", "Segoe UI", Tahoma, sans-serif',
    amiri: '"Amiri", "Playfair Display", Georgia, serif',
    naskh: '"Noto Naskh Arabic", Georgia, "Times New Roman", serif',
    mono: '"IBM Plex Mono", "IBM Plex Sans Arabic", monospace'
  };

  const FONT_SCALES = { sm: 0.9, md: 1, lg: 1.09 };
  const LINE_HEIGHTS = { compact: 1.5, normal: 1.75, relaxed: 1.98 };

  const DEFAULT_DESIGN = {
    paletteId: "teal",
    primary: "#0f4c5c",
    heading: "#132a33",
    text: "#37444d",
    bg: "#ffffff",
    fontHeading: "cairo",
    fontBody: "ibm",
    fontSize: "md",
    spacing: "normal"
  };

  const UI = {
    ar: {
      pageTitle: "سيرة — منشئ السيرة الذاتية ودليل التوظيف",
      brandName: "سيرة",
      brandSub: "SIRA · RESUME BUILDER",
      navBuilder: "منشئ السيرة",
      navArticles: "مقالات ودليل التوظيف",
      langToggle: "English",
      mobileEditor: "المحتوى",
      mobilePreview: "المعاينة والتصميم",
      eyebrow: "مساحة عملك",
      editorHeading: "اصنع سيرتك الذاتية<br /><em>بتصميم يعكس هويتك.</em>",
      editorSubtitle: "نموذج واحد احترافي ومعتمد، مع حرية كاملة في اختيار الألوان والخطوط ومعاينة فورية.",
      step1Title: "المحتوى",
      step1Sub: "أضف بياناتك وخبراتك",
      step2Title: "الألوان والخطوط",
      step2Sub: "خصّص مظهر السيرة",
      completionLabel: "اكتمال السيرة الذاتية",
      hintStart: "ابدأ بإدخال بياناتك الشخصية",
      hintMore: "أضف المزيد من تفاصيلك المهنية",
      hintGood: "أنت في الطريق الصحيح",
      hintAlmost: "سيرتك الذاتية شبه مكتملة وجاهزة للطباعة",
      hintDone: "رائع! سيرتك الذاتية مكتملة",
      personalTitle: "البيانات الشخصية",
      personalHint: "كيف يمكن لأصحاب العمل الوصول إليك؟",
      photoLabel: "الصورة الشخصية (اختيارية)",
      photoUpload: "رفع صورة",
      photoRemove: "حذف",
      photoSpec: "JPG أو PNG أو WebP · بحد أقصى 2 ميجابايت",
      lblFullName: "الاسم الكامل",
      phFullName: "مثال: أحمد المنصوري",
      lblJobTitle: "المسمى الوظيفي",
      phJobTitle: "مثال: مطور واجهات أمامية",
      lblLocation: "المدينة / الدولة",
      phLocation: "الدوحة، قطر",
      lblEmail: "البريد الإلكتروني",
      phEmail: "name@example.com",
      lblPhone: "رقم الهاتف",
      phPhone: "+974 0000 0000",
      lblSummary: "النبذة التعريفية",
      phSummary: "اكتب ملخصاً مركزاً عن خبرتك وأبرز إنجازاتك وهدفك المهني...",
      summaryNote: "اكتفِ بسطرين إلى أربعة أسطر وابدأ بالقيمة التي تضيفها.",
      experienceTitle: "الخبرات العملية",
      experienceHint: "أبرز محطاتك وإنجازاتك المهنية",
      addExperience: "إضافة خبرة عملية",
      educationTitle: "المؤهلات العلمية",
      educationHint: "الدراسة والتخصصات التي تدعم مسارك",
      addEducation: "إضافة مؤهل علمي",
      skillsTitle: "المهارات",
      skillsHint: "ما الذي تتقنه مهنياً وتقنياً؟",
      lblSkills: "المهارات",
      skillsMuted: "افصل بينها بفاصلة",
      phSkills: "إدارة المشاريع، تحليل البيانات، Figma، التواصل الفعّال",
      skillsNote: "تظهر كل مهارة كوسم أنيق داخل المعاينة (يدعم الفاصلة العربية ، والإنجليزية ,).",
      headingsOptTitle: "تخصيص العناوين داخل السيرة",
      headingsOptHint: "اختياري — غيّر أسماء الأقسام لتناسب مجالك أو الإعلان الوظيفي",
      lblHSummary: "عنوان النبذة",
      lblHExperience: "عنوان الخبرات",
      lblHEducation: "عنوان المؤهلات",
      lblHSkills: "عنوان المهارات",
      resetHeadings: "استعادة العناوين الافتراضية",
      printLabel: "طباعة / حفظ PDF",
      sampleBtn: "تعبئة مثال",
      resetBtn: "مسح الكل",
      privacy: "تُحفظ مسودتك وإعدادات الألوان تلقائياً في هذا المتصفح فقط.",
      studioKicker: "استوديو التصميم",
      studioTitle: "نموذج واحد احترافي — تحكّم كامل بالألوان والخطوط",
      studioSubtitle: "اختر لوحة ألوان جاهزة أو عدّل كل لون ونوع خط بحرية فورية.",
      resetDesign: "إعادة ضبط المظهر",
      palettesLabel: "لوحات ألوان جاهزة (لنفس النموذج)",
      customPaletteName: "مخصص",
      customColorsLabel: "تخصيص الألوان بدقة",
      lblCPrimary: "اللون الأساسي",
      lblCHeading: "لون العناوين",
      lblCText: "لون النصوص",
      lblCBg: "خلفية الورقة",
      bgPresetsLabel: "خلفيات مقترحة:",
      contrastWarn: "تباين الألوان منخفض — يُنصح بتغميق النص أو تفتيح الخلفية",
      typographyLabel: "التحكم بالخطوط والتباعد",
      lblFHeading: "خط العناوين والاسم",
      lblFBody: "خط النصوص والتفاصيل",
      lblFSize: "حجم الخط",
      lblSpacing: "تباعد الأسطر",
      sizeLabels: { sm: "صغير", md: "متوسط", lg: "كبير" },
      spacingLabels: { compact: "مضغوط", normal: "مريح", relaxed: "واسع" },
      previewHeading: "معاينة حية",
      paperSpec: "A4 · صفحة واحدة · نموذج موحّد",
      defName: "الاسم الكامل",
      defTitle: "المسمى الوظيفي",
      defEmail: "name@example.com",
      defPhone: "+974 0000 0000",
      defLocation: "المدينة، الدولة",
      defSummary: "ستظهر نبذتك المهنية هنا بمجرد كتابتها. أضف بضعة أسطر واضحة تبرز خبرتك وأهم القيم التي تضيفها للعمل.",
      defExpEmpty: "ستظهر خبراتك العملية هنا عند إضافتها.",
      defEduEmpty: "ستظهر مؤهلاتك العلمية هنا عند إضافتها.",
      defSkill1: "مهارة تقنية",
      defSkill2: "مهارة شخصية",
      defHSummary: "النبذة التعريفية",
      defHExperience: "الخبرات العملية",
      defHEducation: "المؤهلات العلمية",
      defHSkills: "المهارات",
      footerLabel: "سيرة ذاتية احترافية",
      tipTitle: "نصيحة سريعة",
      tipBody: "ابدأ وصف إنجازاتك بأفعال قوية مثل «طوّرت» و«قدت» و«رفعت الكفاءة»، وأضف أرقاماً متى أمكن.",
      tipLink: "اقرأ دليل الكتابة ←",
      promoKicker: "مكتبة سيرة المعرفية",
      promoHeading: "تعلّم كيف تكتب سيرة ذاتية تقنع مسؤولي التوظيف",
      promoText: "مقالات عملية حول مفهوم السيرة الذاتية، خطوات كتابتها، العناوين الأساسية داخلها، وأذكى طرق البحث عن عمل.",
      promoBtn: "تصفّح المقالات",
      articlesEyebrow: "دليل سيرة للتوظيف",
      articlesHeading: "مقالات عملية للسيرة الذاتية<br /><em>والبحث عن عمل بذكاء.</em>",
      articlesSubtitle: "كل ما تحتاجه لتجهيز سيرة ذاتية واضحة، اختيار العناوين المناسبة، وتخطيط رحلة بحثك عن الوظيفة بثقة.",
      searchPlaceholder: "ابحث في المقالات...",
      readMore: "اقرأ المقال",
      articlesEmpty: "لا توجد مقالات مطابقة لبحثك. جرّب كلمة مفتاحية أخرى.",
      backToArticles: "العودة إلى المقالات",
      readerCtaTitle: "جاهز لتطبيق ما قرأت؟",
      readerCtaText: "انتقل الآن إلى منشئ السيرة الذاتية وأنشئ صفحتك بالألوان والخطوط التي تعبّر عنك.",
      readerCtaBtn: "افتح منشئ السيرة",
      relatedHeading: "مقالات أخرى قد تهمك",
      footerCopy: "سيرة — منصة مجانية لإنشاء السيرة الذاتية بخصوصية كاملة على جهازك.",
      footerBuilder: "منشئ السيرة",
      footerArticles: "المقالات والإرشادات",
      saveReady: "جاهز للبدء",
      saveRestored: "تمت استعادة المسودة",
      saveSaving: "جارٍ الحفظ…",
      saveLocal: "تم الحفظ محلياً",
      saveAuto: "محفوظ تلقائياً",
      saveCleared: "تم مسح المسودة",
      confirmReset: "هل أنت متأكد من مسح جميع البيانات المدخلة؟",
      photoTooLarge: "حجم الصورة يتجاوز 2 ميجابايت",
      photoUpdated: "تم تحديث الصورة الشخصية",
      photoRemoved: "تم حذف الصورة الشخصية",
      photoStorageWarn: "تم عرض الصورة الآن، لكن مساحة التخزين المحلي ممتلئة لحفظها بعد إعادة التحميل.",
      expItemLabel: "خبرة عملية",
      eduItemLabel: "مؤهل علمي",
      removeExp: "حذف الخبرة",
      removeEdu: "حذف المؤهل",
      expRoleLbl: "المسمى الوظيفي",
      expRolePh: "مثال: مطور برمجيات",
      expCompanyLbl: "اسم الشركة / الجهة",
      expCompanyPh: "شركة التقنية الحديثة",
      expDateLbl: "الفترة الزمنية",
      expDatePh: "2022 — حتى الآن",
      expDescLbl: "أبرز المهام والإنجازات",
      expDescPh: "اذكر أهم مسؤولياتك والنتائج التي حققتها بأرقام واضحة...",
      eduDegreeLbl: "الدرجة العلمية / التخصص",
      eduDegreePh: "مثال: بكالوريوس علوم الحاسوب",
      eduSchoolLbl: "الجامعة / المؤسسة التعليمية",
      eduSchoolPh: "جامعة قطر",
      eduYearLbl: "سنة التخرج",
      eduYearPh: "2021",
      fontOptions: {
        heading: {
          cairo: "Cairo — القاهرة (عصري وواضح)",
          ibm: "IBM Plex — احترافي ومتوازن",
          tajawal: "Tajawal — تجوال (ناعم)",
          readex: "Readex Pro — هندسي",
          amiri: "Amiri / Playfair — كلاسيكي أنيق",
          naskh: "Noto Naskh — أكاديمي رسمي",
          mono: "IBM Plex Mono — تقني"
        },
        body: {
          ibm: "IBM Plex — احترافي ومريح للقراءة",
          cairo: "Cairo — القاهرة (واضح)",
          tajawal: "Tajawal — تجوال (ناعم)",
          readex: "Readex Pro — هندسي",
          naskh: "Noto Naskh — كلاسيكي رسمي",
          amiri: "Amiri — أدبي وأنيق",
          mono: "IBM Plex Mono — تقني"
        }
      },
      sample: {
        fullName: "ليان عبد الله",
        jobTitle: "مصممة منتجات رقمية",
        email: "lian@example.com",
        phone: "+974 5555 2140",
        location: "الدوحة، قطر",
        summary: "مصممة منتجات رقمية أحوّل الأفكار المعقّدة إلى تجارب سهلة وواضحة. لدي خبرة في بناء أنظمة التصميم المتكاملة والعمل مع فرق متعددة التخصصات من مرحلة البحث الأولي حتى الإطلاق.",
        skills: "تصميم الواجهات، Figma، أنظمة التصميم، أبحاث المستخدم، إدارة المشاريع، التحليل البصري",
        experiences: [
          {
            role: "مصممة منتجات رقمية",
            company: "استوديو نواة التقني",
            date: "2022 — حتى الآن",
            desc: "قدت تصميم تجربة المستخدم من البحث حتى الإطلاق، ما رفع معدل إكمال التسجيل بنسبة 28%."
          },
          {
            role: "مصممة واجهات مستخدم",
            company: "شركة مدار الإبداعية",
            date: "2020 — 2022",
            desc: "طوّرت مكتبة مكوّنات مشتركة دعمت أكثر من 12 مشروعاً رقمياً وقلّصت وقت التصميم بمقدار الثلث."
          }
        ],
        education: [
          { degree: "بكالوريوس التصميم الجرافيكي", school: "جامعة قطر", year: "2020" }
        ]
      }
    },
    en: {
      pageTitle: "Sira — Resume Builder & Career Guide",
      brandName: "Sira",
      brandSub: "RESUME BUILDER",
      navBuilder: "Resume Builder",
      navArticles: "Career Articles",
      langToggle: "العربية",
      mobileEditor: "Content",
      mobilePreview: "Preview & Design",
      eyebrow: "Your workspace",
      editorHeading: "Build a crisp resume<br /><em>styled your way.</em>",
      editorSubtitle: "One polished, ATS-friendly template with complete freedom over colors, fonts, and live preview.",
      step1Title: "Content",
      step1Sub: "Add your experience",
      step2Title: "Colors & Fonts",
      step2Sub: "Personalize the look",
      completionLabel: "Resume completion",
      hintStart: "Start with your personal details",
      hintMore: "Add more of your career story",
      hintGood: "You are on the right track",
      hintAlmost: "Almost complete and ready to print",
      hintDone: "Great work! Your resume is complete",
      personalTitle: "Personal details",
      personalHint: "How can employers reach you?",
      photoLabel: "Profile photo (optional)",
      photoUpload: "Upload photo",
      photoRemove: "Remove",
      photoSpec: "JPG, PNG, or WebP · up to 2 MB",
      lblFullName: "Full name",
      phFullName: "e.g. Alex Morgan",
      lblJobTitle: "Job title",
      phJobTitle: "e.g. Front-end developer",
      lblLocation: "City / country",
      phLocation: "Doha, Qatar",
      lblEmail: "Email",
      phEmail: "hello@example.com",
      lblPhone: "Phone",
      phPhone: "+974 0000 0000",
      lblSummary: "Professional summary",
      phSummary: "Write a focused summary of your experience, top strengths, and career goals...",
      summaryNote: "Keep it to 2–4 lines and lead with the value you bring.",
      experienceTitle: "Work experience",
      experienceHint: "Your strongest roles and wins",
      addExperience: "Add work experience",
      educationTitle: "Education",
      educationHint: "Degrees and qualifications supporting your path",
      addEducation: "Add education",
      skillsTitle: "Skills",
      skillsHint: "What do you excel at?",
      lblSkills: "Skills",
      skillsMuted: "separate with commas",
      phSkills: "Project management, Data analysis, Figma, Communication",
      skillsNote: "Each skill renders as a clean tag in the live preview.",
      headingsOptTitle: "Customize section headings",
      headingsOptHint: "Optional — rename sections to match your field or posting",
      lblHSummary: "Summary heading",
      lblHExperience: "Experience heading",
      lblHEducation: "Education heading",
      lblHSkills: "Skills heading",
      resetHeadings: "Restore default headings",
      printLabel: "Print / Save PDF",
      sampleBtn: "Fill example",
      resetBtn: "Clear all",
      privacy: "Your draft and color settings stay automatically in this browser only.",
      studioKicker: "Design Studio",
      studioTitle: "One unified template — full color & font control",
      studioSubtitle: "Pick a curated color palette or fine-tune every color and typeface live.",
      resetDesign: "Reset look",
      palettesLabel: "Color palettes (same single template)",
      customPaletteName: "Custom",
      customColorsLabel: "Fine-tune colors",
      lblCPrimary: "Accent color",
      lblCHeading: "Headings",
      lblCText: "Body text",
      lblCBg: "Paper color",
      bgPresetsLabel: "Paper tints:",
      contrastWarn: "Low contrast — try darker text or a lighter paper color",
      typographyLabel: "Fonts & spacing",
      lblFHeading: "Heading font",
      lblFBody: "Body font",
      lblFSize: "Font size",
      lblSpacing: "Line spacing",
      sizeLabels: { sm: "Small", md: "Medium", lg: "Large" },
      spacingLabels: { compact: "Compact", normal: "Normal", relaxed: "Relaxed" },
      previewHeading: "Live preview",
      paperSpec: "A4 · single page · unified template",
      defName: "Full name",
      defTitle: "Job title",
      defEmail: "hello@example.com",
      defPhone: "+974 0000 0000",
      defLocation: "City, country",
      defSummary: "Your professional summary will appear here. Add a few crisp lines highlighting your experience and value.",
      defExpEmpty: "Your work experience will appear here as you add it.",
      defEduEmpty: "Your education will appear here as you add it.",
      defSkill1: "Technical skill",
      defSkill2: "Soft skill",
      defHSummary: "Professional summary",
      defHExperience: "Work experience",
      defHEducation: "Education",
      defHSkills: "Skills",
      footerLabel: "Professional resume",
      tipTitle: "Quick tip",
      tipBody: "Open achievements with strong action verbs like “built”, “led”, and “improved”, and add metrics when possible.",
      tipLink: "Read writing guide →",
      promoKicker: "Sira Knowledge Hub",
      promoHeading: "Learn how to write a resume that wins interviews",
      promoText: "Practical guides covering resume fundamentals, step-by-step writing, standard headings, and smart job searching.",
      promoBtn: "Browse articles",
      articlesEyebrow: "Sira Career Guide",
      articlesHeading: "Practical guides for resumes<br /><em>and smarter job searching.</em>",
      articlesSubtitle: "Everything you need to structure clear headings, polish your story, and approach your job search with confidence.",
      searchPlaceholder: "Search articles...",
      readMore: "Read article",
      articlesEmpty: "No articles match your search. Try another keyword.",
      backToArticles: "Back to articles",
      readerCtaTitle: "Ready to apply what you read?",
      readerCtaText: "Jump into the resume builder and craft a page styled with your own colors and fonts.",
      readerCtaBtn: "Open builder",
      relatedHeading: "More helpful articles",
      footerCopy: "Sira — a free, privacy-first resume builder stored locally on your device.",
      footerBuilder: "Resume Builder",
      footerArticles: "Articles & Guides",
      saveReady: "Ready to begin",
      saveRestored: "Draft restored",
      saveSaving: "Saving…",
      saveLocal: "Saved locally",
      saveAuto: "Autosaved",
      saveCleared: "Draft cleared",
      confirmReset: "Are you sure you want to clear all entered data?",
      photoTooLarge: "The selected photo is larger than 2 MB.",
      photoUpdated: "Profile photo updated",
      photoRemoved: "Profile photo removed",
      photoStorageWarn: "Photo applied, though browser storage is full so it may not persist after reload.",
      expItemLabel: "Experience entry",
      eduItemLabel: "Education entry",
      removeExp: "Remove",
      removeEdu: "Remove",
      expRoleLbl: "Job title",
      expRolePh: "e.g. Software developer",
      expCompanyLbl: "Company",
      expCompanyPh: "Modern Tech Co.",
      expDateLbl: "Dates",
      expDatePh: "2022 — present",
      expDescLbl: "Responsibilities & achievements",
      expDescPh: "Highlight key wins and measurable results...",
      eduDegreeLbl: "Degree / specialization",
      eduDegreePh: "e.g. BSc Computer Science",
      eduSchoolLbl: "University / institution",
      eduSchoolPh: "Qatar University",
      eduYearLbl: "Graduation year",
      eduYearPh: "2021",
      fontOptions: {
        heading: {
          cairo: "Cairo — Clean & modern",
          ibm: "IBM Plex — Crisp & balanced",
          tajawal: "Tajawal — Soft geometric",
          readex: "Readex Pro — Structured",
          amiri: "Amiri / Playfair — Classic serif",
          naskh: "Noto Naskh — Formal academic",
          mono: "IBM Plex Mono — Technical"
        },
        body: {
          ibm: "IBM Plex — Crisp & legible",
          cairo: "Cairo — Clear sans",
          tajawal: "Tajawal — Soft geometric",
          readex: "Readex Pro — Structured",
          naskh: "Noto Naskh — Formal serif",
          amiri: "Amiri — Editorial serif",
          mono: "IBM Plex Mono — Technical"
        }
      },
      sample: {
        fullName: "Lian Abdullah",
        jobTitle: "Digital product designer",
        email: "lian@example.com",
        phone: "+974 5555 2140",
        location: "Doha, Qatar",
        summary: "Digital product designer turning complex workflows into simple, useful experiences. Experienced in building cohesive design systems and partnering with cross-functional teams from discovery to launch.",
        skills: "Interface design, Figma, Design systems, User research, Project management, Prototyping",
        experiences: [
          {
            role: "Digital product designer",
            company: "Nawa Technology Studio",
            date: "2022 — present",
            desc: "Led product UX from early research to launch, improving sign-up completion by 28%."
          },
          {
            role: "Interface designer",
            company: "Madar Creative Co.",
            date: "2020 — 2022",
            desc: "Built a shared component library supporting 12+ digital products and cutting handoff time by a third."
          }
        ],
        education: [
          { degree: "B.A. Graphic Design", school: "Qatar University", year: "2020" }
        ]
      }
    }
  };

  // State
  let lang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar";
  let design = loadDesign();
  let photoData = "";
  try {
    photoData = localStorage.getItem(PHOTO_KEY) || "";
  } catch (e) {
    photoData = "";
  }
  let activeCategory = "all";
  let searchQuery = "";
  let activeArticleId = null;
  let saveTimer = null;
  let statusResetTimer = null;

  const basicFields = [
    { input: "fullName", preview: "preview-name", defKey: "defName" },
    { input: "jobTitle", preview: "preview-title", defKey: "defTitle" },
    { input: "email", preview: "preview-email", defKey: "defEmail" },
    { input: "phone", preview: "preview-phone", defKey: "defPhone" },
    { input: "location", preview: "preview-location", defKey: "defLocation" },
    { input: "summary", preview: "preview-summary", defKey: "defSummary" }
  ];

  const headingFields = [
    { input: "heading-summary-input", preview: "cv-h-summary", defKey: "defHSummary" },
    { input: "heading-experience-input", preview: "cv-h-experience", defKey: "defHExperience" },
    { input: "heading-education-input", preview: "cv-h-education", defKey: "defHEducation" },
    { input: "heading-skills-input", preview: "cv-h-skills", defKey: "defHSkills" }
  ];

  const $ = (id) => document.getElementById(id);

  function t() {
    return UI[lang];
  }

  function announce(msg) {
    const region = $("live-region");
    if (region) region.textContent = msg;
  }

  function loadDesign() {
    try {
      const saved = JSON.parse(localStorage.getItem(DESIGN_KEY));
      if (saved && typeof saved === "object") {
        return { ...DEFAULT_DESIGN, ...saved };
      }
    } catch (e) {
      // ignore corrupted storage
    }
    return { ...DEFAULT_DESIGN };
  }

  function saveDesign() {
    try {
      localStorage.setItem(DESIGN_KEY, JSON.stringify(design));
    } catch (e) {
      // ignore storage errors
    }
  }

  // Color luminance & contrast check (WCAG relative luminance)
  function hexToRgb(hex) {
    const clean = String(hex || "").replace("#", "");
    if (clean.length !== 6) return { r: 255, g: 255, b: 255 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function relativeLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const toLinear = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  }

  function contrastRatio(hex1, hex2) {
    const l1 = relativeLuminance(hex1);
    const l2 = relativeLuminance(hex2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  // Build palette cards for the SINGLE unified template
  function renderPaletteCards() {
    const container = $("palette-carousel");
    container.replaceChildren();
    COLOR_PALETTES.forEach((palette) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-card";
      btn.dataset.paletteId = palette.id;
      btn.setAttribute("role", "option");
      const active = design.paletteId === palette.id;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));

      const mini = document.createElement("span");
      mini.className = "mini-unified-sheet";
      mini.style.setProperty("--p-primary", palette.primary);
      mini.style.setProperty("--p-heading", palette.heading);
      mini.style.setProperty("--p-text", palette.text);
      mini.style.setProperty("--p-bg", palette.bg);
      mini.append(document.createElement("i"), document.createElement("b"), document.createElement("em"));

      const label = document.createElement("strong");
      label.textContent = palette.name[lang];

      btn.append(mini, label);
      btn.addEventListener("click", () => {
        design.paletteId = palette.id;
        design.primary = palette.primary;
        design.heading = palette.heading;
        design.text = palette.text;
        design.bg = palette.bg;
        saveDesign();
        applyDesign();
        announce(palette.name[lang]);
      });
      container.appendChild(btn);
    });
  }

  function applyDesign() {
    const paper = $("cv-document");
    paper.style.setProperty("--cv-primary", design.primary);
    paper.style.setProperty("--cv-heading", design.heading);
    paper.style.setProperty("--cv-text", design.text);
    paper.style.setProperty("--cv-bg", design.bg);
    paper.style.setProperty("--cv-font-heading", FONT_STACKS[design.fontHeading] || FONT_STACKS.cairo);
    paper.style.setProperty("--cv-font-body", FONT_STACKS[design.fontBody] || FONT_STACKS.ibm);
    paper.style.setProperty("--cv-scale", String(FONT_SCALES[design.fontSize] || 1));
    paper.style.setProperty("--cv-lh", String(LINE_HEIGHTS[design.spacing] || 1.75));

    // Sync color pickers & hex labels
    const map = [
      ["primary", "color-primary", "hex-primary"],
      ["heading", "color-heading", "hex-heading"],
      ["text", "color-text", "hex-text"],
      ["bg", "color-bg", "hex-bg"]
    ];
    map.forEach(([key, inputId, hexId]) => {
      const val = String(design[key] || "#000000");
      $(inputId).value = val;
      $(hexId).textContent = val.toUpperCase();
    });

    // Sync active palette indicator
    const matched = COLOR_PALETTES.find((p) => p.id === design.paletteId);
    $("palette-active-name").textContent = matched ? matched.name[lang] : t().customPaletteName;
    document.querySelectorAll(".palette-card").forEach((card) => {
      const active = card.dataset.paletteId === design.paletteId;
      card.classList.toggle("active", active);
      card.setAttribute("aria-selected", String(active));
    });

    // Sync bg preset chips
    document.querySelectorAll(".bg-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.bg.toLowerCase() === String(design.bg).toLowerCase());
    });

    // Sync font selects & segmented controls
    $("font-heading").value = design.fontHeading;
    $("font-body").value = design.fontBody;
    document.querySelectorAll("[data-font-size]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.fontSize === design.fontSize);
    });
    document.querySelectorAll("[data-spacing]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.spacing === design.spacing);
    });

    // Check text vs background contrast
    const ratio = contrastRatio(design.text, design.bg);
    $("contrast-warning").hidden = ratio >= 3.8;
  }

  // ==================== PREVIEW RENDERING ====================
  function updateBasicPreview() {
    const copy = t();
    basicFields.forEach(({ input, preview, defKey }) => {
      const value = $(input).value.trim();
      const el = $(preview);
      el.textContent = value || copy[defKey];
      el.classList.toggle("placeholder-text", !value);
    });
    const name = $("fullName").value.trim();
    const footerName = $("preview-footer-name");
    footerName.textContent = name || copy.defName;
    footerName.classList.toggle("placeholder-text", !name);
  }

  function updateHeadingsPreview() {
    const copy = t();
    headingFields.forEach(({ input, preview, defKey }) => {
      const inputEl = $(input);
      const val = inputEl.value.trim();
      inputEl.placeholder = copy[defKey];
      $(preview).textContent = val || copy[defKey];
    });
  }

  function getSkills() {
    // Supports BOTH Arabic comma (،) and English comma (,)
    return $("skills")
      .value.split(/[,،]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function updateSkillsPreview() {
    const list = $("preview-skills");
    list.replaceChildren();
    const skills = getSkills();
    if (!skills.length) {
      [t().defSkill1, t().defSkill2].forEach((lbl) => {
        const li = document.createElement("li");
        li.className = "placeholder-skill";
        li.textContent = lbl;
        list.appendChild(li);
      });
      return;
    }
    skills.forEach((skill) => {
      const li = document.createElement("li");
      li.textContent = skill;
      list.appendChild(li);
    });
  }

  function createField(labelText, className, placeholder, type = "text") {
    const wrapper = document.createElement("div");
    wrapper.className = "field";
    const lbl = document.createElement("label");
    lbl.textContent = labelText;
    const input = document.createElement(type === "textarea" ? "textarea" : "input");
    input.className = className;
    input.placeholder = placeholder;
    if (type === "textarea") input.rows = 3;
    else input.type = type;
    wrapper.append(lbl, input);
    return { wrapper, input };
  }

  function createDynamicItem(type) {
    const copy = t();
    const item = document.createElement("div");
    item.className = "dynamic-item";
    item.dataset.type = type;

    const top = document.createElement("div");
    top.className = "item-topline";
    const lbl = document.createElement("span");
    lbl.className = "item-label";
    lbl.textContent = type === "experience" ? copy.expItemLabel : copy.eduItemLabel;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-button";
    removeBtn.textContent = type === "experience" ? copy.removeExp : copy.removeEdu;
    removeBtn.addEventListener("click", () => {
      item.remove();
      updateDynamicPreviews();
      saveDraft();
    });
    top.append(lbl, removeBtn);
    item.appendChild(top);

    if (type === "experience") {
      const role = createField(copy.expRoleLbl, "exp-role", copy.expRolePh);
      const grid = document.createElement("div");
      grid.className = "field-grid field-grid-2";
      const company = createField(copy.expCompanyLbl, "exp-company", copy.expCompanyPh);
      const date = createField(copy.expDateLbl, "exp-date", copy.expDatePh);
      grid.append(company.wrapper, date.wrapper);
      const desc = createField(copy.expDescLbl, "exp-desc", copy.expDescPh, "textarea");
      item.append(role.wrapper, grid, desc.wrapper);
    } else {
      const degree = createField(copy.eduDegreeLbl, "edu-degree", copy.eduDegreePh);
      const grid = document.createElement("div");
      grid.className = "field-grid field-grid-2";
      const school = createField(copy.eduSchoolLbl, "edu-school", copy.eduSchoolPh);
      const year = createField(copy.eduYearLbl, "edu-year", copy.eduYearPh);
      grid.append(school.wrapper, year.wrapper);
      item.append(degree.wrapper, grid);
    }

    item.querySelectorAll("input, textarea").forEach((el) => {
      el.addEventListener("input", () => {
        updateDynamicPreviews();
        scheduleSave();
      });
    });

    return item;
  }

  function refreshDynamicLabels() {
    const copy = t();
    document.querySelectorAll(".dynamic-item").forEach((item) => {
      const isExp = item.dataset.type === "experience";
      item.querySelector(".item-label").textContent = isExp ? copy.expItemLabel : copy.eduItemLabel;
      item.querySelector(".remove-button").textContent = isExp ? copy.removeExp : copy.removeEdu;
      const labels = item.querySelectorAll("label");
      const inputs = item.querySelectorAll("input, textarea");
      if (isExp) {
        const l = [copy.expRoleLbl, copy.expCompanyLbl, copy.expDateLbl, copy.expDescLbl];
        const p = [copy.expRolePh, copy.expCompanyPh, copy.expDatePh, copy.expDescPh];
        labels.forEach((el, i) => (el.textContent = l[i]));
        inputs.forEach((el, i) => (el.placeholder = p[i]));
      } else {
        const l = [copy.eduDegreeLbl, copy.eduSchoolLbl, copy.eduYearLbl];
        const p = [copy.eduDegreePh, copy.eduSchoolPh, copy.eduYearPh];
        labels.forEach((el, i) => (el.textContent = l[i]));
        inputs.forEach((el, i) => (el.placeholder = p[i]));
      }
    });
  }

  function addExperience(values = {}) {
    const item = createDynamicItem("experience");
    $("experience-list").appendChild(item);
    if (values.role) item.querySelector(".exp-role").value = values.role;
    if (values.company) item.querySelector(".exp-company").value = values.company;
    if (values.date) item.querySelector(".exp-date").value = values.date;
    if (values.desc) item.querySelector(".exp-desc").value = values.desc;
    updateDynamicPreviews();
  }

  function addEducation(values = {}) {
    const item = createDynamicItem("education");
    $("education-list").appendChild(item);
    if (values.degree) item.querySelector(".edu-degree").value = values.degree;
    if (values.school) item.querySelector(".edu-school").value = values.school;
    if (values.year) item.querySelector(".edu-year").value = values.year;
    updateDynamicPreviews();
  }

  function renderExperience() {
    const container = $("preview-experience");
    container.replaceChildren();
    const entries = [...$("experience-list").querySelectorAll(".dynamic-item")]
      .map((item) => ({
        role: item.querySelector(".exp-role").value.trim(),
        company: item.querySelector(".exp-company").value.trim(),
        date: item.querySelector(".exp-date").value.trim(),
        desc: item.querySelector(".exp-desc").value.trim()
      }))
      .filter((e) => Object.values(e).some(Boolean));

    if (!entries.length) {
      const empty = document.createElement("p");
      empty.className = "empty-preview";
      empty.textContent = t().defExpEmpty;
      container.appendChild(empty);
      return;
    }

    entries.forEach((entry) => {
      const wrap = document.createElement("div");
      wrap.className = "cv-item";

      const head = document.createElement("div");
      head.className = "cv-item-header";
      const role = document.createElement("span");
      role.textContent = entry.role || t().expRoleLbl;
      head.appendChild(role);

      if (entry.date) {
        const date = document.createElement("span");
        date.className = "cv-item-date";
        date.textContent = entry.date;
        head.appendChild(date);
      }

      wrap.appendChild(head);

      if (entry.company) {
        const sub = document.createElement("div");
        sub.className = "cv-item-sub";
        sub.textContent = entry.company;
        wrap.appendChild(sub);
      }

      if (entry.desc) {
        const desc = document.createElement("p");
        desc.className = "cv-item-desc";
        desc.textContent = entry.desc;
        wrap.appendChild(desc);
      }

      container.appendChild(wrap);
    });
  }

  function renderEducation() {
    const container = $("preview-education");
    container.replaceChildren();
    const entries = [...$("education-list").querySelectorAll(".dynamic-item")]
      .map((item) => ({
        degree: item.querySelector(".edu-degree").value.trim(),
        school: item.querySelector(".edu-school").value.trim(),
        year: item.querySelector(".edu-year").value.trim()
      }))
      .filter((e) => Object.values(e).some(Boolean));

    if (!entries.length) {
      const empty = document.createElement("p");
      empty.className = "empty-preview";
      empty.textContent = t().defEduEmpty;
      container.appendChild(empty);
      return;
    }

    entries.forEach((entry) => {
      const wrap = document.createElement("div");
      wrap.className = "cv-item";

      const head = document.createElement("div");
      head.className = "cv-item-header";
      const degree = document.createElement("span");
      degree.textContent = entry.degree || t().eduDegreeLbl;
      head.appendChild(degree);

      if (entry.year) {
        const year = document.createElement("span");
        year.className = "cv-item-date";
        year.textContent = entry.year;
        head.appendChild(year);
      }

      wrap.appendChild(head);

      if (entry.school) {
        const sub = document.createElement("div");
        sub.className = "cv-item-sub";
        sub.textContent = entry.school;
        wrap.appendChild(sub);
      }

      container.appendChild(wrap);
    });
  }

  function updateCompletion() {
    const copy = t();
    const personalCount = ["fullName", "jobTitle", "email", "phone", "location", "summary"].filter(
      (id) => $(id).value.trim()
    ).length;
    const hasExp = [...$("experience-list").querySelectorAll("input, textarea")].some((el) => el.value.trim());
    const hasEdu = [...$("education-list").querySelectorAll("input")].some((el) => el.value.trim());
    const hasSkills = getSkills().length > 0;
    const completedSections = [personalCount >= 2, hasExp, hasEdu, hasSkills].filter(Boolean).length;
    const pct = Math.min(
      100,
      Math.round((personalCount / 6) * 45 + (hasExp ? 20 : 0) + (hasEdu ? 20 : 0) + (hasSkills ? 15 : 0))
    );

    $("completion-value").textContent = `${pct}%`;
    $("completion-bar").style.width = `${pct}%`;
    $("completion-hint").textContent =
      pct === 0
        ? copy.hintStart
        : pct < 45
        ? copy.hintMore
        : pct < 80
        ? copy.hintGood
        : pct < 100
        ? copy.hintAlmost
        : copy.hintDone;
    $("step-count").textContent = `${String(Math.min(completedSections + 1, 4)).padStart(2, "0")} / 04`;
  }

  function updateDynamicPreviews() {
    renderExperience();
    renderEducation();
    updateCompletion();
  }

  // ==================== DRAFT PERSISTENCE ====================
  function collectDraft() {
    const fields = {};
    ["fullName", "jobTitle", "location", "email", "phone", "summary", "skills"].forEach((id) => {
      fields[id] = $(id).value;
    });
    const headings = {};
    headingFields.forEach(({ input }) => {
      headings[input] = $(input).value;
    });
    const experiences = [...$("experience-list").querySelectorAll(".dynamic-item")].map((item) => ({
      role: item.querySelector(".exp-role").value,
      company: item.querySelector(".exp-company").value,
      date: item.querySelector(".exp-date").value,
      desc: item.querySelector(".exp-desc").value
    }));
    const education = [...$("education-list").querySelectorAll(".dynamic-item")].map((item) => ({
      degree: item.querySelector(".edu-degree").value,
      school: item.querySelector(".edu-school").value,
      year: item.querySelector(".edu-year").value
    }));
    return { fields, headings, experiences, education };
  }

  function saveDraft() {
    clearTimeout(saveTimer);
    clearTimeout(statusResetTimer);
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(collectDraft()));
    } catch (e) {
      // storage may be unavailable
    }
    $("save-status").textContent = t().saveLocal;
    statusResetTimer = setTimeout(() => {
      $("save-status").textContent = t().saveAuto;
    }, 1800);
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    $("save-status").textContent = t().saveSaving;
    saveTimer = setTimeout(saveDraft, 450);
  }

  function loadDraft() {
    let draft = null;
    try {
      draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
    } catch (e) {
      draft = null;
    }
    if (!draft) return false;
    Object.entries(draft.fields || {}).forEach(([id, val]) => {
      const el = $(id);
      if (el && el.type !== "file") el.value = val;
    });
    Object.entries(draft.headings || {}).forEach(([id, val]) => {
      const el = $(id);
      if (el) el.value = val;
    });
    (draft.experiences || []).forEach((v) => addExperience(v));
    (draft.education || []).forEach((v) => addEducation(v));
    if (!draft.experiences?.length) addExperience();
    if (!draft.education?.length) addEducation();
    return true;
  }

  function fillSample() {
    const s = t().sample;
    $("fullName").value = s.fullName;
    $("jobTitle").value = s.jobTitle;
    $("email").value = s.email;
    $("phone").value = s.phone;
    $("location").value = s.location;
    $("summary").value = s.summary;
    $("skills").value = s.skills;
    $("experience-list").replaceChildren();
    $("education-list").replaceChildren();
    s.experiences.forEach((e) => addExperience(e));
    s.education.forEach((e) => addEducation(e));
    updateBasicPreview();
    updateSkillsPreview();
    updateDynamicPreviews();
    saveDraft();
    announce(t().sampleBtn);
  }

  function resetForm() {
    if (!window.confirm(t().confirmReset)) return;
    $("cv-form").reset();
    $("experience-list").replaceChildren();
    $("education-list").replaceChildren();
    addExperience();
    addEducation();
    updateBasicPreview();
    updateHeadingsPreview();
    updateSkillsPreview();
    updateDynamicPreviews();
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch (e) {
      // ignore
    }
    $("save-status").textContent = t().saveCleared;
  }

  // ==================== PHOTO ====================
  function renderPhoto() {
    const hasPhoto = Boolean(photoData);
    const editorImg = $("editor-photo");
    const previewImg = $("preview-photo");
    editorImg.hidden = !hasPhoto;
    previewImg.hidden = !hasPhoto;
    $("photo-placeholder").hidden = hasPhoto;
    $("remove-photo").hidden = !hasPhoto;
    if (hasPhoto) {
      editorImg.src = photoData;
      previewImg.src = photoData;
    }
  }

  // ==================== ARTICLES LIBRARY ====================
  function buildArticleSvg(type, accent, soft) {
    const bg = soft || "#e9f2f4";
    const fg = accent || "#0f4c5c";
    if (type === "steps") {
      return `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="180" fill="${bg}"/>
        <circle cx="340" cy="40" r="70" fill="${fg}" opacity="0.08"/>
        <rect x="48" y="106" width="66" height="44" rx="10" fill="#fff" stroke="${fg}" stroke-width="2" opacity="0.9"/>
        <rect x="132" y="76" width="66" height="74" rx="10" fill="#fff" stroke="${fg}" stroke-width="2"/>
        <rect x="216" y="46" width="66" height="104" rx="10" fill="${fg}" opacity="0.92"/>
        <rect x="300" y="28" width="52" height="122" rx="10" fill="#fff" stroke="${fg}" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="64" y1="126" x2="98" y2="126" stroke="${fg}" stroke-width="3" stroke-linecap="round"/>
        <line x1="148" y1="98" x2="182" y2="98" stroke="${fg}" stroke-width="3" stroke-linecap="round"/>
        <line x1="232" y1="70" x2="266" y2="70" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
        <line x1="232" y1="86" x2="258" y2="86" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      </svg>`;
    }
    if (type === "sections") {
      return `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="180" fill="${bg}"/>
        <rect x="86" y="18" width="228" height="144" rx="14" fill="#fff" stroke="${fg}" stroke-width="2"/>
        <rect x="108" y="38" width="6" height="18" rx="3" fill="${fg}"/>
        <rect x="122" y="41" width="90" height="10" rx="5" fill="${fg}" opacity="0.85"/>
        <rect x="108" y="70" width="6" height="18" rx="3" fill="${fg}" opacity="0.6"/>
        <rect x="122" y="73" width="160" height="10" rx="5" fill="${fg}" opacity="0.22"/>
        <rect x="108" y="102" width="6" height="18" rx="3" fill="${fg}" opacity="0.6"/>
        <rect x="122" y="105" width="140" height="10" rx="5" fill="${fg}" opacity="0.22"/>
        <rect x="108" y="134" width="52" height="14" rx="7" fill="${fg}" opacity="0.16"/>
        <rect x="168" y="134" width="62" height="14" rx="7" fill="${fg}" opacity="0.16"/>
        <rect x="238" y="134" width="44" height="14" rx="7" fill="${fg}" opacity="0.16"/>
      </svg>`;
    }
    if (type === "compass") {
      return `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="180" fill="${bg}"/>
        <circle cx="200" cy="90" r="64" fill="#fff" stroke="${fg}" stroke-width="2"/>
        <circle cx="200" cy="90" r="46" fill="none" stroke="${fg}" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.45"/>
        <polygon points="200,38 214,90 200,104 186,90" fill="${fg}"/>
        <polygon points="200,142 214,90 200,76 186,90" fill="${fg}" opacity="0.24"/>
        <circle cx="200" cy="90" r="5" fill="#fff"/>
        <circle cx="80" cy="54" r="14" fill="${fg}" opacity="0.12"/>
        <circle cx="320" cy="126" r="22" fill="${fg}" opacity="0.12"/>
      </svg>`;
    }
    if (type === "palette") {
      return `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="180" fill="${bg}"/>
        <rect x="78" y="42" width="68" height="96" rx="14" fill="#0f4c5c" transform="rotate(-8 112 90)"/>
        <rect x="134" y="34" width="68" height="96" rx="14" fill="#1e4fa3" transform="rotate(-2 168 82)"/>
        <rect x="194" y="34" width="68" height="96" rx="14" fill="#c96442" transform="rotate(4 228 82)"/>
        <rect x="252" y="42" width="68" height="96" rx="14" fill="#7c2d3f" transform="rotate(10 286 90)"/>
        <circle cx="112" cy="116" r="7" fill="#fff" opacity="0.75"/>
        <circle cx="168" cy="112" r="7" fill="#fff" opacity="0.75"/>
        <circle cx="228" cy="112" r="7" fill="#fff" opacity="0.75"/>
        <circle cx="286" cy="116" r="7" fill="#fff" opacity="0.75"/>
      </svg>`;
    }
    if (type === "check") {
      return `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="180" fill="${bg}"/>
        <rect x="92" y="24" width="216" height="132" rx="14" fill="#fff" stroke="${fg}" stroke-width="2"/>
        <circle cx="126" cy="58" r="10" fill="#2a7b62"/>
        <path d="M122 58 l3 3 l6 -6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="148" y="53" width="132" height="10" rx="5" fill="${fg}" opacity="0.22"/>
        <circle cx="126" cy="92" r="10" fill="#2a7b62"/>
        <path d="M122 92 l3 3 l6 -6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="148" y="87" width="112" height="10" rx="5" fill="${fg}" opacity="0.22"/>
        <circle cx="126" cy="126" r="10" fill="${fg}"/>
        <path d="M122 122 l8 8 M130 122 l-8 8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="148" y="121" width="96" height="10" rx="5" fill="${fg}" opacity="0.32"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="180" fill="${bg}"/>
      <circle cx="70" cy="145" r="65" fill="${fg}" opacity="0.08"/>
      <rect x="115" y="20" width="170" height="140" rx="12" fill="#fff" stroke="${fg}" stroke-width="2"/>
      <rect x="115" y="20" width="170" height="12" rx="4" fill="${fg}"/>
      <rect x="135" y="48" width="84" height="10" rx="5" fill="${fg}" opacity="0.88"/>
      <rect x="135" y="66" width="54" height="6" rx="3" fill="${fg}" opacity="0.38"/>
      <rect x="234" y="46" width="32" height="32" rx="8" fill="${fg}" opacity="0.14"/>
      <rect x="135" y="94" width="130" height="6" rx="3" fill="${fg}" opacity="0.18"/>
      <rect x="135" y="108" width="114" height="6" rx="3" fill="${fg}" opacity="0.18"/>
      <rect x="135" y="122" width="124" height="6" rx="3" fill="${fg}" opacity="0.18"/>
      <rect x="135" y="138" width="44" height="10" rx="5" fill="${fg}" opacity="0.22"/>
      <rect x="186" y="138" width="44" height="10" rx="5" fill="${fg}" opacity="0.22"/>
    </svg>`;
  }

  function renderArticleFilters() {
    const container = $("article-filters");
    container.replaceChildren();
    const cats = window.SIRA_ARTICLE_CATEGORIES || {};
    Object.entries(cats).forEach(([key, names]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.setAttribute("role", "tab");
      const isActive = activeCategory === key;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      btn.textContent = names[lang];
      btn.addEventListener("click", () => {
        activeCategory = key;
        renderArticleFilters();
        renderArticlesGrid();
      });
      container.appendChild(btn);
    });
  }

  function renderArticlesGrid() {
    const grid = $("articles-grid");
    const empty = $("articles-empty");
    const list = window.SIRA_ARTICLES || [];
    const cats = window.SIRA_ARTICLE_CATEGORIES || {};
    const q = searchQuery.trim().toLowerCase();

    const filtered = list.filter((art) => {
      const matchesCat = activeCategory === "all" || art.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const hay = [
        art.title[lang],
        art.excerpt[lang],
        ...(art.sections[lang] || []).map((s) => (s.text || "") + " " + (s.items || []).join(" "))
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    grid.replaceChildren();
    empty.hidden = filtered.length > 0;

    filtered.forEach((art) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "article-card";
      card.addEventListener("click", () => openArticle(art.id));

      const artBox = document.createElement("div");
      artBox.className = "article-card-art";
      artBox.innerHTML = buildArticleSvg(art.illustration, art.accent, art.soft);

      const body = document.createElement("div");
      body.className = "article-card-body";

      const meta = document.createElement("div");
      meta.className = "article-meta";
      const badge = document.createElement("span");
      badge.className = "article-category-badge";
      badge.style.background = art.soft;
      badge.style.color = art.accent;
      badge.textContent = cats[art.category]?.[lang] || "";
      const time = document.createElement("span");
      time.className = "article-read-time";
      time.textContent = art.readTime[lang];
      meta.append(badge, time);

      const h2 = document.createElement("h2");
      h2.textContent = art.title[lang];

      const p = document.createElement("p");
      p.textContent = art.excerpt[lang];

      const more = document.createElement("span");
      more.className = "article-read-more";
      more.textContent = `${t().readMore} ${lang === "ar" ? "←" : "→"}`;

      body.append(meta, h2, p, more);
      card.append(artBox, body);
      grid.appendChild(card);
    });
  }

  function openArticle(articleId) {
    const list = window.SIRA_ARTICLES || [];
    const cats = window.SIRA_ARTICLE_CATEGORIES || {};
    const art = list.find((a) => a.id === articleId);
    if (!art) return;
    activeArticleId = articleId;

    $("articles-index").hidden = true;
    $("article-reader").hidden = false;

    const badge = $("reader-category");
    badge.textContent = cats[art.category]?.[lang] || "";
    badge.style.background = art.soft;
    badge.style.color = art.accent;
    $("reader-time").textContent = art.readTime[lang];
    $("reader-title").textContent = art.title[lang];
    $("reader-lead").textContent = art.excerpt[lang];
    $("reader-art").innerHTML = buildArticleSvg(art.illustration, art.accent, art.soft);

    const body = $("reader-body");
    body.replaceChildren();
    (art.sections[lang] || []).forEach((block) => {
      if (block.type === "h2") {
        const el = document.createElement("h2");
        el.textContent = block.text;
        body.appendChild(el);
      } else if (block.type === "p") {
        const el = document.createElement("p");
        el.textContent = block.text;
        body.appendChild(el);
      } else if (block.type === "ul") {
        const ul = document.createElement("ul");
        (block.items || []).forEach((txt) => {
          const li = document.createElement("li");
          li.textContent = txt;
          ul.appendChild(li);
        });
        body.appendChild(ul);
      } else if (block.type === "callout") {
        const box = document.createElement("div");
        box.className = "article-callout";
        const strong = document.createElement("strong");
        strong.textContent = block.title;
        const p = document.createElement("p");
        p.textContent = block.text;
        box.append(strong, p);
        body.appendChild(box);
      } else if (block.type === "compare") {
        const grid = document.createElement("div");
        grid.className = "article-compare";
        const bad = document.createElement("div");
        bad.className = "compare-box bad";
        bad.innerHTML = `<span></span><p></p>`;
        bad.querySelector("span").textContent = block.badLabel;
        bad.querySelector("p").textContent = block.badText;
        const good = document.createElement("div");
        good.className = "compare-box good";
        good.innerHTML = `<span></span><p></p>`;
        good.querySelector("span").textContent = block.goodLabel;
        good.querySelector("p").textContent = block.goodText;
        grid.append(bad, good);
        body.appendChild(grid);
      }
    });

    // Related articles
    const related = list.filter((a) => a.id !== art.id).slice(0, 2);
    const relGrid = $("related-grid");
    relGrid.replaceChildren();
    related.forEach((r) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "related-card";
      const sm = document.createElement("small");
      sm.textContent = cats[r.category]?.[lang] || "";
      const st = document.createElement("strong");
      st.textContent = r.title[lang];
      btn.append(sm, st);
      btn.addEventListener("click", () => openArticle(r.id));
      relGrid.appendChild(btn);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeArticleReader() {
    activeArticleId = null;
    $("article-reader").hidden = true;
    $("articles-index").hidden = false;
  }

  // ==================== VIEW SWITCHING ====================
  function switchView(viewName, scrollToTop = true) {
    const isArticles = viewName === "articles";
    $("view-builder").hidden = isArticles;
    $("view-articles").hidden = !isArticles;
    $("nav-builder").classList.toggle("active", !isArticles);
    $("nav-articles").classList.toggle("active", isArticles);
    if (!isArticles) {
      closeArticleReader();
    }
    if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setMobilePane(pane) {
    document.querySelector(".workspace").dataset.mobilePane = pane;
    document.querySelectorAll(".mobile-switch-btn").forEach((btn) => {
      const active = btn.dataset.mobilePane === pane;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  // ==================== LANGUAGE APPLICATION ====================
  function applyLanguage() {
    const copy = t();
    const isAr = lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.body.classList.toggle("rtl-mode", isAr);
    document.title = copy.pageTitle;

    $("brand-name").textContent = copy.brandName;
    $("brand-sub").textContent = copy.brandSub;
    $("nav-builder").querySelector("span").textContent = copy.navBuilder;
    $("nav-articles").querySelector("span").textContent = copy.navArticles;
    $("language-toggle").textContent = copy.langToggle;
    $("mobile-to-editor").textContent = copy.mobileEditor;
    $("mobile-to-preview").textContent = copy.mobilePreview;
    $("eyebrow-text").textContent = copy.eyebrow;
    $("editor-heading").innerHTML = copy.editorHeading;
    $("editor-subtitle").textContent = copy.editorSubtitle;

    $("content-step").querySelector("strong").textContent = copy.step1Title;
    $("content-step").querySelector("small").textContent = copy.step1Sub;
    $("design-step").querySelector("strong").textContent = copy.step2Title;
    $("design-step").querySelector("small").textContent = copy.step2Sub;
    $("completion-label").textContent = copy.completionLabel;

    $("personal-heading").textContent = copy.personalTitle;
    $("personal-hint").textContent = copy.personalHint;
    $("photo-label").textContent = copy.photoLabel;
    $("photo-upload-text").textContent = copy.photoUpload;
    $("remove-photo").textContent = copy.photoRemove;
    $("photo-spec").textContent = copy.photoSpec;
    $("label-fullName").textContent = copy.lblFullName;
    $("fullName").placeholder = copy.phFullName;
    $("label-jobTitle").textContent = copy.lblJobTitle;
    $("jobTitle").placeholder = copy.phJobTitle;
    $("label-location").textContent = copy.lblLocation;
    $("location").placeholder = copy.phLocation;
    $("label-email").textContent = copy.lblEmail;
    $("email").placeholder = copy.phEmail;
    $("label-phone").textContent = copy.lblPhone;
    $("phone").placeholder = copy.phPhone;
    $("label-summary").textContent = copy.lblSummary;
    $("summary").placeholder = copy.phSummary;
    $("summary-note").textContent = copy.summaryNote;

    $("experience-heading").textContent = copy.experienceTitle;
    $("experience-hint").textContent = copy.experienceHint;
    $("add-experience").innerHTML = `<span>+</span> ${copy.addExperience}`;
    $("education-heading").textContent = copy.educationTitle;
    $("education-hint").textContent = copy.educationHint;
    $("add-education").innerHTML = `<span>+</span> ${copy.addEducation}`;
    $("skills-heading").textContent = copy.skillsTitle;
    $("skills-hint").textContent = copy.skillsHint;
    $("label-skills").textContent = copy.lblSkills;
    $("skills-muted").textContent = copy.skillsMuted;
    $("skills").placeholder = copy.phSkills;
    $("skills-note").textContent = copy.skillsNote;

    $("headings-opt-title").textContent = copy.headingsOptTitle;
    $("headings-opt-hint").textContent = copy.headingsOptHint;
    $("lbl-h-summary").textContent = copy.lblHSummary;
    $("lbl-h-experience").textContent = copy.lblHExperience;
    $("lbl-h-education").textContent = copy.lblHEducation;
    $("lbl-h-skills").textContent = copy.lblHSkills;
    $("reset-headings-btn").textContent = copy.resetHeadings;

    $("print-label").textContent = copy.printLabel;
    $("sample-button").textContent = copy.sampleBtn;
    $("reset-button").textContent = copy.resetBtn;
    $("privacy-text").textContent = copy.privacy;

    $("studio-kicker").textContent = copy.studioKicker;
    $("studio-title").textContent = copy.studioTitle;
    $("studio-subtitle").textContent = copy.studioSubtitle;
    $("reset-design-btn").textContent = copy.resetDesign;
    $("palettes-label").textContent = copy.palettesLabel;
    $("custom-colors-label").textContent = copy.customColorsLabel;
    $("lbl-c-primary").textContent = copy.lblCPrimary;
    $("lbl-c-heading").textContent = copy.lblCHeading;
    $("lbl-c-text").textContent = copy.lblCText;
    $("lbl-c-bg").textContent = copy.lblCBg;
    $("bg-presets-label").textContent = copy.bgPresetsLabel;
    $("contrast-warning").textContent = copy.contrastWarn;
    $("typography-label").textContent = copy.typographyLabel;
    $("lbl-f-heading").textContent = copy.lblFHeading;
    $("lbl-f-body").textContent = copy.lblFBody;
    $("lbl-f-size").textContent = copy.lblFSize;
    $("lbl-spacing").textContent = copy.lblSpacing;

    [...$("font-heading").options].forEach((opt) => {
      if (copy.fontOptions.heading[opt.value]) opt.textContent = copy.fontOptions.heading[opt.value];
    });
    [...$("font-body").options].forEach((opt) => {
      if (copy.fontOptions.body[opt.value]) opt.textContent = copy.fontOptions.body[opt.value];
    });
    document.querySelectorAll("[data-font-size]").forEach((btn) => {
      btn.textContent = copy.sizeLabels[btn.dataset.fontSize];
    });
    document.querySelectorAll("[data-spacing]").forEach((btn) => {
      btn.textContent = copy.spacingLabels[btn.dataset.spacing];
    });

    $("preview-heading").textContent = copy.previewHeading;
    $("paper-spec").textContent = copy.paperSpec;
    $("cv-footer-label").textContent = copy.footerLabel;
    $("tip-title").textContent = copy.tipTitle;
    $("tip-body").textContent = copy.tipBody;
    $("open-articles-from-tip").textContent = copy.tipLink;

    $("promo-kicker").textContent = copy.promoKicker;
    $("promo-heading").textContent = copy.promoHeading;
    $("promo-text").textContent = copy.promoText;
    $("open-articles-promo").textContent = copy.promoBtn;

    $("articles-eyebrow").textContent = copy.articlesEyebrow;
    $("articles-heading").innerHTML = copy.articlesHeading;
    $("articles-subtitle").textContent = copy.articlesSubtitle;
    $("article-search").placeholder = copy.searchPlaceholder;
    $("articles-empty").textContent = copy.articlesEmpty;
    $("back-to-articles-label").textContent = copy.backToArticles;
    $("reader-cta-title").textContent = copy.readerCtaTitle;
    $("reader-cta-text").textContent = copy.readerCtaText;
    $("reader-cta-btn").textContent = copy.readerCtaBtn;
    $("related-heading").textContent = copy.relatedHeading;

    $("footer-copy").textContent = copy.footerCopy;
    $("footer-builder-link").textContent = copy.footerBuilder;
    $("footer-articles-link").textContent = copy.footerArticles;

    renderPaletteCards();
    applyDesign();
    refreshDynamicLabels();
    updateBasicPreview();
    updateHeadingsPreview();
    updateSkillsPreview();
    updateDynamicPreviews();
    renderArticleFilters();
    renderArticlesGrid();
    if (activeArticleId) openArticle(activeArticleId);
  }

  // ==================== EVENT BINDINGS ====================
  basicFields.forEach(({ input }) => {
    $(input).addEventListener("input", () => {
      updateBasicPreview();
      updateCompletion();
      scheduleSave();
    });
  });

  headingFields.forEach(({ input }) => {
    $(input).addEventListener("input", () => {
      updateHeadingsPreview();
      scheduleSave();
    });
  });

  $("reset-headings-btn").addEventListener("click", () => {
    headingFields.forEach(({ input }) => ($(input).value = ""));
    updateHeadingsPreview();
    saveDraft();
  });

  $("skills").addEventListener("input", () => {
    updateSkillsPreview();
    updateCompletion();
    scheduleSave();
  });

  $("add-experience").addEventListener("click", () => {
    addExperience();
    scheduleSave();
  });

  $("add-education").addEventListener("click", () => {
    addEducation();
    scheduleSave();
  });

  $("sample-button").addEventListener("click", fillSample);
  $("reset-button").addEventListener("click", resetForm);

  $("print-button").addEventListener("click", () => {
    const originalTitle = document.title;
    const name = $("fullName").value.trim() || (lang === "ar" ? "السيرة-الذاتية" : "Resume");
    document.title = `CV - ${name}`;
    window.print();
    setTimeout(() => {
      document.title = originalTitle;
    }, 300);
  });

  // Color controls
  [
    ["color-primary", "primary"],
    ["color-heading", "heading"],
    ["color-text", "text"],
    ["color-bg", "bg"]
  ].forEach(([id, key]) => {
    $(id).addEventListener("input", (e) => {
      design[key] = e.target.value;
      design.paletteId = "custom";
      saveDesign();
      applyDesign();
    });
  });

  document.querySelectorAll(".bg-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      design.bg = chip.dataset.bg;
      design.paletteId = "custom";
      saveDesign();
      applyDesign();
    });
  });

  // Font & spacing controls
  $("font-heading").addEventListener("change", (e) => {
    design.fontHeading = e.target.value;
    saveDesign();
    applyDesign();
  });

  $("font-body").addEventListener("change", (e) => {
    design.fontBody = e.target.value;
    saveDesign();
    applyDesign();
  });

  document.querySelectorAll("[data-font-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      design.fontSize = btn.dataset.fontSize;
      saveDesign();
      applyDesign();
    });
  });

  document.querySelectorAll("[data-spacing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      design.spacing = btn.dataset.spacing;
      saveDesign();
      applyDesign();
    });
  });

  $("reset-design-btn").addEventListener("click", () => {
    design = { ...DEFAULT_DESIGN };
    saveDesign();
    applyDesign();
  });

  // Photo controls
  $("photo-input").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      announce(t().photoTooLarge);
      alert(t().photoTooLarge);
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      photoData = String(reader.result);
      try {
        localStorage.setItem(PHOTO_KEY, photoData);
      } catch (err) {
        announce(t().photoStorageWarn);
      }
      renderPhoto();
      announce(t().photoUpdated);
    });
    reader.readAsDataURL(file);
  });

  $("remove-photo").addEventListener("click", () => {
    photoData = "";
    $("photo-input").value = "";
    try {
      localStorage.removeItem(PHOTO_KEY);
    } catch (e) {
      // ignore
    }
    renderPhoto();
    announce(t().photoRemoved);
  });

  // Navigation & workflow
  $("brand-home").addEventListener("click", () => switchView("builder"));
  $("nav-builder").addEventListener("click", () => switchView("builder"));
  $("nav-articles").addEventListener("click", () => switchView("articles"));
  $("footer-builder-link").addEventListener("click", () => switchView("builder"));
  $("footer-articles-link").addEventListener("click", () => switchView("articles"));
  $("open-articles-promo").addEventListener("click", () => switchView("articles"));
  $("open-articles-from-tip").addEventListener("click", () => {
    switchView("articles");
    openArticle("how-to-write-cv");
  });
  $("back-to-articles").addEventListener("click", closeArticleReader);
  $("reader-cta-btn").addEventListener("click", () => switchView("builder"));

  $("article-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderArticlesGrid();
  });

  $("content-step").addEventListener("click", () => {
    $("content-step").classList.add("active");
    $("design-step").classList.remove("active");
    setMobilePane("editor");
    $("cv-form").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("design-step").addEventListener("click", () => {
    $("design-step").classList.add("active");
    $("content-step").classList.remove("active");
    setMobilePane("preview");
    $("design-studio").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelectorAll(".mobile-switch-btn").forEach((btn) => {
    btn.addEventListener("click", () => setMobilePane(btn.dataset.mobilePane));
  });

  $("language-toggle").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      // ignore
    }
    applyLanguage();
  });

  // ==================== INIT ====================
  const restored = loadDraft();
  if (!restored) {
    addExperience();
    addEducation();
  }
  renderPhoto();
  applyLanguage();
  $("save-status").textContent = restored ? t().saveRestored : t().saveReady;
})();
