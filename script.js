const STORAGE_KEY = "sira-cv-draft-v1";

const basicFields = [
  { input: "fullName", preview: "preview-name", defaultText: "Full name" },
  { input: "jobTitle", preview: "preview-title", defaultText: "Job title" },
  { input: "email", preview: "preview-email", defaultText: "hello@example.com" },
  { input: "phone", preview: "preview-phone", defaultText: "+974 0000 0000" },
  { input: "location", preview: "preview-location", defaultText: "City, country" },
  { input: "summary", preview: "preview-summary", defaultText: "Your professional summary will appear here. Add a few lines that give readers a quick sense of your experience and direction." }
];

const refs = {
  form: document.getElementById("cv-form"),
  experienceList: document.getElementById("experience-list"),
  educationList: document.getElementById("education-list"),
  previewExperience: document.getElementById("preview-experience"),
  previewEducation: document.getElementById("preview-education"),
  previewSkills: document.getElementById("preview-skills"),
  saveStatus: document.getElementById("save-status"),
  completionValue: document.getElementById("completion-value"),
  completionBar: document.getElementById("completion-bar"),
  completionHint: document.getElementById("completion-hint"),
  liveRegion: document.getElementById("live-region")
};

let saveTimer;

function setPreviewText(id, value, defaultText) {
  const element = document.getElementById(id);
  element.textContent = value || defaultText;
  element.classList.toggle("placeholder-text", !value);
}

function updateBasicPreview() {
  basicFields.forEach(({ input, preview, defaultText }) => setPreviewText(preview, document.getElementById(input).value.trim(), defaultText));
  const name = document.getElementById("fullName").value.trim();
  const footerName = document.getElementById("preview-footer-name");
  footerName.textContent = name || "Full name";
  footerName.classList.toggle("placeholder-text", !name);
}

function getSkills() {
  return document.getElementById("skills").value.split(/[,]/).map((skill) => skill.trim()).filter(Boolean);
}

function updateSkillsPreview() {
  refs.previewSkills.replaceChildren();
  const skills = getSkills();
  if (!skills.length) {
    ["A skill", "Another skill"].forEach((label) => {
      const li = document.createElement("li");
      li.className = "placeholder-skill";
      li.textContent = label;
      refs.previewSkills.appendChild(li);
    });
    return;
  }
  skills.forEach((skill) => {
    const li = document.createElement("li");
    li.textContent = skill;
    refs.previewSkills.appendChild(li);
  });
}

function createField(label, className, placeholder, type = "text") {
  const wrapper = document.createElement("div");
  wrapper.className = "field";
  const labelElement = document.createElement("label");
  labelElement.textContent = label;
  const input = document.createElement(type === "textarea" ? "textarea" : "input");
  input.className = className;
  input.placeholder = placeholder;
  if (type === "textarea") input.rows = 3;
  else input.type = type;
  wrapper.append(labelElement, input);
  return { wrapper, input };
}

function createDynamicItem(type) {
  const item = document.createElement("div");
  item.className = "dynamic-item";
  item.dataset.type = type;

  const topLine = document.createElement("div");
  topLine.className = "item-topline";
  const itemLabel = document.createElement("span");
  itemLabel.className = "item-label";
  itemLabel.textContent = type === "experience" ? "New experience" : "New qualification";
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = type === "experience" ? "Remove experience" : "Remove qualification";
  removeButton.addEventListener("click", () => {
    item.remove();
    updateDynamicPreviews();
    saveDraft();
    announce(type === "experience" ? "Experience removed" : "Qualification removed");
  });
  topLine.append(itemLabel, removeButton);
  item.appendChild(topLine);

  if (type === "experience") {
    const role = createField("Job title", "exp-role", "e.g. Software developer");
    const grid = document.createElement("div");
    grid.className = "field-grid field-grid-2";
    const company = createField("Company", "exp-company", "Modern Tech Co.");
    const date = createField("Dates", "exp-date", "2022 — present");
    grid.append(company.wrapper, date.wrapper);
    const description = createField("Responsibilities and achievements", "exp-desc", "Share your key responsibilities and wins...", "textarea");
    item.append(role.wrapper, grid, description.wrapper);
  } else {
    const degree = createField("Degree / specialization", "edu-degree", "e.g. BSc Computer Science");
    const grid = document.createElement("div");
    grid.className = "field-grid field-grid-2";
    const school = createField("University / institution", "edu-school", "Qatar University");
    const year = createField("Graduation year", "edu-year", "2021");
    grid.append(school.wrapper, year.wrapper);
    item.append(degree.wrapper, grid);
  }

  item.querySelectorAll("input, textarea").forEach((input) => input.addEventListener("input", () => {
    updateDynamicPreviews();
    scheduleSave();
  }));
  return item;
}

function addExperience(values = {}) {
  const item = createDynamicItem("experience");
  refs.experienceList.appendChild(item);
  if (values.role) item.querySelector(".exp-role").value = values.role;
  if (values.company) item.querySelector(".exp-company").value = values.company;
  if (values.date) item.querySelector(".exp-date").value = values.date;
  if (values.desc) item.querySelector(".exp-desc").value = values.desc;
  updateDynamicPreviews();
}

function addEducation(values = {}) {
  const item = createDynamicItem("education");
  refs.educationList.appendChild(item);
  if (values.degree) item.querySelector(".edu-degree").value = values.degree;
  if (values.school) item.querySelector(".edu-school").value = values.school;
  if (values.year) item.querySelector(".edu-year").value = values.year;
  updateDynamicPreviews();
}

function updateDynamicPreviews() {
  renderExperience();
  renderEducation();
  updateCompletion();
}

function renderExperience() {
  refs.previewExperience.replaceChildren();
  const items = [...refs.experienceList.querySelectorAll(".dynamic-item")];
  const completed = items.map((item) => ({ role: item.querySelector(".exp-role").value.trim(), company: item.querySelector(".exp-company").value.trim(), date: item.querySelector(".exp-date").value.trim(), desc: item.querySelector(".exp-desc").value.trim() })).filter((entry) => Object.values(entry).some(Boolean));
  if (!completed.length) {
    const empty = document.createElement("p");
    empty.className = "empty-preview";
    empty.textContent = "Your experience will appear here as you add it.";
    refs.previewExperience.appendChild(empty);
    return;
  }
  completed.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "cv-item";
    const header = document.createElement("div");
    header.className = "cv-item-header";
    const role = document.createElement("span");
    role.textContent = entry.role || "Job title";
    const date = document.createElement("span");
    date.className = "cv-item-date";
    date.textContent = entry.date;
    header.append(role, date);
    const company = document.createElement("div");
    company.className = "cv-item-sub";
    company.textContent = entry.company;
    item.append(header, company);
    if (entry.desc) {
      const desc = document.createElement("p");
      desc.className = "cv-item-desc";
      desc.textContent = entry.desc;
      item.appendChild(desc);
    }
    refs.previewExperience.appendChild(item);
  });
}

function renderEducation() {
  refs.previewEducation.replaceChildren();
  const items = [...refs.educationList.querySelectorAll(".dynamic-item")];
  const completed = items.map((item) => ({ degree: item.querySelector(".edu-degree").value.trim(), school: item.querySelector(".edu-school").value.trim(), year: item.querySelector(".edu-year").value.trim() })).filter((entry) => Object.values(entry).some(Boolean));
  if (!completed.length) {
    const empty = document.createElement("p");
    empty.className = "empty-preview";
    empty.textContent = "Your education will appear here as you add it.";
    refs.previewEducation.appendChild(empty);
    return;
  }
  completed.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "cv-item";
    const header = document.createElement("div");
    header.className = "cv-item-header";
    const degree = document.createElement("span");
    degree.textContent = entry.degree || "Degree / specialization";
    const year = document.createElement("span");
    year.className = "cv-item-date";
    year.textContent = entry.year;
    header.append(degree, year);
    const school = document.createElement("div");
    school.className = "cv-item-sub";
    school.textContent = entry.school;
    item.append(header, school);
    refs.previewEducation.appendChild(item);
  });
}

function updateCompletion() {
  const personalValues = ["fullName", "jobTitle", "email", "phone", "location", "summary"].filter((id) => document.getElementById(id).value.trim()).length;
  const hasExperience = [...refs.experienceList.querySelectorAll("input, textarea")].some((input) => input.value.trim());
  const hasEducation = [...refs.educationList.querySelectorAll("input")].some((input) => input.value.trim());
  const hasSkills = getSkills().length > 0;
  const completedSections = [personalValues >= 2, hasExperience, hasEducation, hasSkills].filter(Boolean).length;
  const percentage = Math.min(100, Math.round((personalValues / 6) * 45 + (hasExperience ? 20 : 0) + (hasEducation ? 20 : 0) + (hasSkills ? 15 : 0)));
  refs.completionValue.textContent = `${percentage}%`;
  refs.completionBar.style.width = `${percentage}%`;
  refs.completionHint.textContent = percentage === 0 ? "Start with your personal details" : percentage < 45 ? "Add more of your details" : percentage < 80 ? "You are on the right track" : "Your resume is nearly complete";
  document.querySelector(".step-count").textContent = `${String(Math.min(completedSections + 1, 4)).padStart(2, "0")} / 04`;
}

function collectDraft() {
  const fields = {};
  refs.form.querySelectorAll("input, textarea").forEach((input) => {
    if (!input.classList.contains("exp-role") && !input.classList.contains("exp-company") && !input.classList.contains("exp-date") && !input.classList.contains("exp-desc") && !input.classList.contains("edu-degree") && !input.classList.contains("edu-school") && !input.classList.contains("edu-year")) fields[input.id] = input.value;
  });
  const experiences = [...refs.experienceList.querySelectorAll(".dynamic-item")].map((item) => ({ role: item.querySelector(".exp-role").value, company: item.querySelector(".exp-company").value, date: item.querySelector(".exp-date").value, desc: item.querySelector(".exp-desc").value }));
  const education = [...refs.educationList.querySelectorAll(".dynamic-item")].map((item) => ({ degree: item.querySelector(".edu-degree").value, school: item.querySelector(".edu-school").value, year: item.querySelector(".edu-year").value }));
  return { fields, experiences, education };
}

function saveDraft() {
  clearTimeout(saveTimer);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(collectDraft())); } catch (error) { /* Storage may be unavailable. */ }
  refs.saveStatus.textContent = "Saved locally";
  setTimeout(() => { refs.saveStatus.textContent = "Saved automatically"; }, 1800);
}

function scheduleSave() {
  clearTimeout(saveTimer);
  refs.saveStatus.textContent = "Saving…";
  saveTimer = setTimeout(saveDraft, 500);
}

function loadDraft() {
  let draft;
  try { draft = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (error) { draft = null; }
  if (!draft) return false;
  Object.entries(draft.fields || {}).forEach(([id, value]) => { if (document.getElementById(id)) document.getElementById(id).value = value; });
  (draft.experiences || []).forEach((values) => addExperience(values));
  (draft.education || []).forEach((values) => addEducation(values));
  return true;
}

function clearDraft() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* Ignore unavailable storage. */ }
}

function resetForm() {
  if (!window.confirm("Are you sure you want to clear all entered data?")) return;
  refs.form.reset();
  refs.experienceList.replaceChildren();
  refs.educationList.replaceChildren();
  addExperience();
  addEducation();
  updateBasicPreview();
  updateSkillsPreview();
  updateDynamicPreviews();
  clearDraft();
  refs.saveStatus.textContent = "Draft cleared";
  announce("All data cleared and the form was reset");
}

function fillSample() {
  const values = { fullName: "Lian Abdullah", jobTitle: "Digital product designer", email: "lian@example.com", phone: "+974 5555 2140", location: "Doha, Qatar", summary: "Digital product designer who turns complex ideas into simple, useful experiences. Experienced in building cohesive design systems and working with cross-functional teams from first sketch to launch.", skills: "Interface design, Figma, design systems, user research, project management" };
  Object.entries(values).forEach(([id, value]) => { document.getElementById(id).value = value; });
  refs.experienceList.replaceChildren();
  refs.educationList.replaceChildren();
  addExperience({ role: "Digital product designer", company: "Nawa Technology Studio", date: "2022 — present", desc: "Led product experience from early research to launch and improved sign-up completion by 28%." });
  addExperience({ role: "Interface designer", company: "Madar Creative Co.", date: "2020 — 2022", desc: "Created a shared component library that supported more than 12 digital projects." });
  addEducation({ degree: "B.A. Graphic Design", school: "Qatar University", year: "2020" });
  updateBasicPreview();
  updateSkillsPreview();
  updateDynamicPreviews();
  saveDraft();
  announce("Example data filled in — edit it to make it yours");
}

function announce(message) { refs.liveRegion.textContent = message; }

basicFields.forEach(({ input }) => document.getElementById(input).addEventListener("input", () => { updateBasicPreview(); updateCompletion(); scheduleSave(); }));
document.getElementById("skills").addEventListener("input", () => { updateSkillsPreview(); updateCompletion(); scheduleSave(); });
document.getElementById("add-experience").addEventListener("click", () => { addExperience(); scheduleSave(); announce("New experience field added"); });
document.getElementById("add-education").addEventListener("click", () => { addEducation(); scheduleSave(); announce("New education field added"); });
document.getElementById("print-button").addEventListener("click", () => { document.title = `CV - ${document.getElementById("fullName").value.trim() || "Resume"}`; window.print(); });
document.getElementById("sample-button").addEventListener("click", fillSample);
document.getElementById("reset-button").addEventListener("click", resetForm);

const restored = loadDraft();
if (!restored) { addExperience(); addEducation(); }
updateBasicPreview();
updateSkillsPreview();
updateDynamicPreviews();
refs.saveStatus.textContent = restored ? "Draft restored" : "Ready to begin";


// Studio customization: eight templates, accent color, font family, and bilingual UI.
const studioState = { language: localStorage.getItem("sira-language") || "en", template: localStorage.getItem("sira-template") || "modern", color: localStorage.getItem("sira-color") || "#3a73d9", font: localStorage.getItem("sira-font") || "system" };
const languageToggle = document.getElementById("language-toggle");
const templateLabels = {
  en: ["Modern Sidebar", "Harvard Classic", "Executive Banner", "Minimalist Swiss", "Creative Split", "Oxford Academic", "Tech Timeline", "Corporate Slate"],
  ar: ["شريط عصري", "هارفارد الكلاسيكي", "لافتة تنفيذية", "سويسري بسيط", "تقسيم إبداعي", "أكسفورد الأكاديمي", "خط زمني تقني", "لوحة مؤسسية"]
};
const uiCopy = {
  en: { toggle: "العربية", workspace: "Your workspace", headline: "Shape your experience<br><em>into one clear page.</em>", intro: "Fill in the details and watch your resume take shape in real time.", preview: "Live preview", paper: "A4 · one page", personal: "Personal details", personalHint: "How can employers reach you?", experience: "Work experience", experienceHint: "Your strongest professional moments", education: "Education", educationHint: "The learning behind your path", skills: "Skills", skillsHint: "What do you do best?", completion: "Resume completion", start: "Start with your personal details", addExperience: "Add work experience", addEducation: "Add education", print: "Print / save PDF", sample: "Fill example", reset: "Clear all", privacy: "Your draft is saved automatically in this browser only.", summary: "Professional summary", expPreview: "Your experience will appear here as you add it.", eduPreview: "Your education will appear here as you add it.", skillsPreview: "Skills", tip: "Quick tip" },
  ar: { toggle: "English", workspace: "مساحة عملك", headline: "رتّب خبرتك<br><em>في صفحة واضحة.</em>", intro: "املأ التفاصيل وشاهد سيرتك تتشكل أمامك مباشرة.", preview: "معاينة حية", paper: "A4 · صفحة واحدة", personal: "البيانات الشخصية", personalHint: "كيف يمكن لأصحاب العمل الوصول إليك؟", experience: "الخبرات العملية", experienceHint: "أقوى محطاتك المهنية", education: "المؤهلات العلمية", educationHint: "التعلم الذي يدعم مسارك", skills: "المهارات", skillsHint: "ما الذي تتقنه؟", completion: "اكتمال السيرة", start: "ابدأ بالبيانات الشخصية", addExperience: "إضافة خبرة عملية", addEducation: "إضافة مؤهل علمي", print: "طباعة / حفظ PDF", sample: "تعبئة مثال", reset: "مسح الكل", privacy: "تُحفظ مسودتك تلقائياً في هذا المتصفح فقط.", summary: "النبذة التعريفية", expPreview: "ستظهر خبراتك هنا عند إضافتها.", eduPreview: "ستظهر مؤهلاتك هنا عند إضافتها.", skillsPreview: "المهارات", tip: "نصيحة سريعة" }
};
function textFor(selector, value) { const node = document.querySelector(selector); if (node) node.textContent = value; }
function updateDynamicLabels() {
  const ar = studioState.language === "ar";
  document.querySelectorAll(".dynamic-item").forEach((item) => {
    const type = item.dataset.type;
    const labels = item.querySelectorAll("label");
    const values = type === "experience" ? (ar ? ["المسمى الوظيفي", "اسم الشركة", "الفترة الزمنية", "وصف المهام والإنجازات"] : ["Job title", "Company", "Dates", "Responsibilities and achievements"]) : (ar ? ["الدرجة العلمية / التخصص", "الجامعة / المؤسسة التعليمية", "سنة التخرج"] : ["Degree / specialization", "University / institution", "Graduation year"]);
    labels.forEach((label, index) => { if (values[index]) label.textContent = values[index]; });
    const remove = item.querySelector(".remove-button");
    if (remove) remove.textContent = type === "experience" ? (ar ? "حذف الخبرة" : "Remove experience") : (ar ? "حذف المؤهل" : "Remove qualification");
  });
}
function applyLanguage() {
  const ar = studioState.language === "ar";
  const copy = uiCopy[studioState.language];
  document.documentElement.lang = ar ? "ar" : "en";
  document.documentElement.dir = ar ? "rtl" : "ltr";
  document.body.classList.toggle("rtl-mode", ar);
  languageToggle.textContent = copy.toggle;
  textFor(".topbar-help", ar ? "كل ما تكتبه يبقى على جهازك" : "Everything stays on your device");
  const eyebrow = document.querySelector(".eyebrow");
  if (eyebrow) eyebrow.innerHTML = `<span class="eyebrow-line"></span>${copy.workspace}`;
  document.getElementById("editor-heading").innerHTML = copy.headline;
  textFor(".editor-intro p", copy.intro);
  textFor(".preview-toolbar #preview-heading", copy.preview);
  textFor(".paper-spec", copy.paper);
  textFor(".toolbar-kicker", ar ? "استوديو التصميم" : "DESIGN STUDIO");
  textFor(".carousel-heading strong", ar ? "اختر الشكل بعد تجهيز قصتك" : "Choose the look after your story is ready");
  textFor(".carousel-heading small", ar ? "يستخدم كل قالب المحتوى نفسه الذي أدخلته." : "Every template uses the same content you entered.");
  const workflowSteps = document.querySelectorAll(".workflow-step");
  if (workflowSteps[0]) { workflowSteps[0].querySelector("strong").textContent = ar ? "المحتوى" : "Content"; workflowSteps[0].querySelector("small").textContent = ar ? "اكتب قصتك" : "Write your story"; }
  if (workflowSteps[1]) { workflowSteps[1].querySelector("strong").textContent = ar ? "التصميم" : "Design"; workflowSteps[1].querySelector("small").textContent = ar ? "اختر مظهرك" : "Choose your look"; }
  const templateSubtitles = ar ? ["نظيف ومرن", "رسمي وخالد", "جريء وواثق", "منظم وهادئ", "تعبيري ودافئ", "أكاديمي راقٍ", "مركز وعصري", "مصقول ومباشر"] : ["Clean & flexible", "Formal & timeless", "Bold & confident", "Structured & quiet", "Expressive & warm", "Refined & scholarly", "Focused & modern", "Polished & direct"];
  document.querySelectorAll(".template-card small").forEach((node, index) => { if (templateSubtitles[index]) node.textContent = templateSubtitles[index]; });
  textFor(".theme-control .toolbar-label", ar ? "اللون" : "Accent");
  textFor(".font-control .toolbar-label", ar ? "الخط" : "Font");
  textFor(".progress-card-top span", copy.completion);
  textFor(".progress-card-bottom span", copy.start);
  textFor("#personal-heading", copy.personal);
  textFor("#personal-heading + p", copy.personalHint);
  textFor("#experience-heading", copy.experience);
  textFor("#experience-heading + p", copy.experienceHint);
  textFor("#education-heading", copy.education);
  textFor("#education-heading + p", copy.educationHint);
  textFor("#skills-heading", copy.skills);
  textFor("#skills-heading + p", copy.skillsHint);
  const addExperienceButton = document.getElementById("add-experience");
  const addEducationButton = document.getElementById("add-education");
  if (addExperienceButton) addExperienceButton.innerHTML = `<span>+</span> ${copy.addExperience}`;
  if (addEducationButton) addEducationButton.innerHTML = `<span>+</span> ${copy.addEducation}`;
  textFor("#print-button", copy.print);
  textFor("#sample-button", copy.sample);
  textFor("#reset-button", copy.reset);
  const privacy = document.querySelector(".privacy-note");
  if (privacy) privacy.lastChild.textContent = ` ${copy.privacy}`;
  const headings = document.querySelectorAll(".cv-block h3");
  [copy.summary, copy.experience, copy.education, copy.skillsPreview].forEach((label, index) => { if (headings[index]) headings[index].lastChild.textContent = ` ${label}`; });
  const emptyExp = document.querySelector("#preview-experience .empty-preview");
  const emptyEdu = document.querySelector("#preview-education .empty-preview");
  if (emptyExp && !emptyExp.closest(".cv-item")) emptyExp.textContent = copy.expPreview;
  if (emptyEdu && !emptyEdu.closest(".cv-item")) emptyEdu.textContent = copy.eduPreview;
  const tipStrong = document.querySelector(".preview-tip strong");
  if (tipStrong) tipStrong.textContent = copy.tip;
  templateLabels[studioState.language].forEach((label, index) => { const button = document.querySelectorAll(".template-option")[index]; if (button) { const title = button.querySelector("strong"); if (title) title.textContent = label; } });
  updateDynamicLabels();
}
function applyStudioSettings() {
  const paper = document.getElementById("cv-document");
  paper.className = `cv-paper template-${studioState.template}`;
  paper.style.setProperty("--user-accent", studioState.color);
  document.getElementById("theme-color").value = studioState.color;
  document.getElementById("font-family").value = studioState.font;
  const fonts = { system: 'Tahoma, "Segoe UI", Arial, sans-serif', serif: 'Georgia, "Times New Roman", serif', geometric: 'Trebuchet MS, Arial, sans-serif', mono: '"Courier New", monospace' };
  paper.style.fontFamily = fonts[studioState.font] || fonts.system;
  document.querySelectorAll(".template-option").forEach((button) => button.classList.toggle("active", button.dataset.template === studioState.template));
}
document.querySelectorAll(".template-option").forEach((button, index) => button.addEventListener("click", () => { studioState.template = button.dataset.template; localStorage.setItem("sira-template", studioState.template); applyStudioSettings(); document.getElementById("carousel-position").textContent = `${String(index + 1).padStart(2, "0")} / 08`; announce(`${button.querySelector("strong")?.textContent || "Resume"} template selected`); }));
document.getElementById("theme-color").addEventListener("input", (event) => { studioState.color = event.target.value; localStorage.setItem("sira-color", studioState.color); applyStudioSettings(); });
document.getElementById("font-family").addEventListener("change", (event) => { studioState.font = event.target.value; localStorage.setItem("sira-font", studioState.font); applyStudioSettings(); });
languageToggle.addEventListener("click", () => { studioState.language = studioState.language === "en" ? "ar" : "en"; localStorage.setItem("sira-language", studioState.language); applyLanguage(); announce(studioState.language === "ar" ? "تم تبديل اللغة إلى العربية" : "Language switched to English"); });
applyStudioSettings();
applyLanguage();

const templateCarousel = document.getElementById("template-carousel");
const templateCards = [...document.querySelectorAll(".template-card")];
document.getElementById("carousel-prev").addEventListener("click", () => templateCarousel.scrollBy({ left: -260, behavior: "smooth" }));
document.getElementById("carousel-next").addEventListener("click", () => templateCarousel.scrollBy({ left: 260, behavior: "smooth" }));
document.getElementById("design-step").addEventListener("click", () => { document.getElementById("design-step").classList.add("active"); document.getElementById("content-step").classList.remove("active"); document.querySelector(".studio-toolbar").scrollIntoView({ behavior: "smooth", block: "center" }); });
document.getElementById("content-step").addEventListener("click", () => { document.getElementById("content-step").classList.add("active"); document.getElementById("design-step").classList.remove("active"); document.querySelector(".editor-form").scrollIntoView({ behavior: "smooth", block: "start" }); });


// Optional profile photo: kept locally and rendered in the resume preview.
let photoData = localStorage.getItem("sira-photo") || "";
const photoInput = document.getElementById("photo-input");
const editorPhoto = document.getElementById("editor-photo");
const previewPhoto = document.getElementById("preview-photo");
const photoPlaceholder = document.getElementById("photo-placeholder");
const removePhotoButton = document.getElementById("remove-photo");
function renderPhoto() {
  const hasPhoto = Boolean(photoData);
  const accentMark = document.querySelector(".cv-accent-mark");
  const paper = document.getElementById("cv-document");
  editorPhoto.hidden = !hasPhoto;
  previewPhoto.hidden = !hasPhoto;
  photoPlaceholder.hidden = hasPhoto;
  removePhotoButton.hidden = !hasPhoto;
  paper.classList.toggle("has-profile-photo", hasPhoto);
  if (accentMark) accentMark.hidden = true;
  if (hasPhoto) { editorPhoto.src = photoData; previewPhoto.src = photoData; }
}
photoInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) { announce(studioState.language === "ar" ? "حجم الصورة يتجاوز 2 ميجابايت" : "The photo is larger than 2 MB"); photoInput.value = ""; return; }
  const reader = new FileReader();
  reader.addEventListener("load", () => { photoData = String(reader.result); localStorage.setItem("sira-photo", photoData); renderPhoto(); announce(studioState.language === "ar" ? "تم تحديث الصورة الشخصية" : "Profile photo updated"); });
  reader.readAsDataURL(file);
});
removePhotoButton.addEventListener("click", () => { photoData = ""; photoInput.value = ""; localStorage.removeItem("sira-photo"); renderPhoto(); announce(studioState.language === "ar" ? "تم حذف الصورة الشخصية" : "Profile photo removed"); });
renderPhoto();
