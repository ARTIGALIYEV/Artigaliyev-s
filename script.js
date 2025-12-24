
// DOM Elements
const projectsContainer = document.getElementById('projects-container');
const blogContainer = document.getElementById('blog-container');
const commentsList = document.getElementById('comments-list');
const commentNameInput = document.getElementById('comment-name');
const commentTextInput = document.getElementById('comment-text');
const saveCommentBtn = document.getElementById('save-comment-btn');
const yearSpan = document.getElementById('year');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const langBtns = document.querySelectorAll('.lang-btn');
const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

// Translations
const translations = {
    en: {
        nav: { about: "About", skills: "Skills", projects: "Projects", blog: "Blog", comments: "Comments", contact: "Contact" },
        hero: { subtitle: "Hello, I'm", role: "Web Designer & CS Student", tagline: "Building clean, minimalist, and human-centered digital experiences.", projects: "View Projects", blog: "Read Blog" },
        about: { title: "About Me", text1: "I'm a student of Mathematics and Computer Science with a passion for web design and frontend development. I don't just write code; I build personal brands and meaningful digital spaces.", text2: "My journey is driven by curiosity—whether it's exploring psychology, diving into self-growth, or keeping a personal daily diary. I believe in continuous learning and creating structured, beautiful things." },
        skills: { title: "Skills & Tools", frontend: "Frontend", design: "Design", tools: "Tools & Other", toolsList: "Git, Responsive Design, Teaching" },
        projects: { title: "Projects" },
        blog: { title: "Latest Thoughts" },
        comments: { title: "Comments", subtitle: "Leave a message for me!", namePlaceholder: "Your Name", textPlaceholder: "Write your message...", save: "Post Comment", noComments: "No comments yet. Be the first!" },
        contact: { title: "Let's Connect", subtitle: "Open for collaborations and interesting conversations.", rights: "All rights reserved." }
    },
    ru: {
        nav: { about: "Обо мне", skills: "Навыки", projects: "Проекты", blog: "Блог", comments: "Комментарии", contact: "Контакты" },
        hero: { subtitle: "Привет, я", role: "Веб-дизайнер и студент CS", tagline: "Создаю чистые, минималистичные и удобные цифровые продукты.", projects: "Смотреть проекты", blog: "Читать блог" },
        about: { title: "Обо мне", text1: "Я студент факультета математики и компьютерных наук, увлеченный веб-дизайном и фронтенд-разработкой. Я не просто пишу код, я создаю личные бренды и значимые цифровые пространства.", text2: "Мой путь движим любопытством — будь то изучение психологии, саморазвитие или ведение личного дневника. Я верю в непрерывное обучение и создание структурированных, красивых вещей." },
        skills: { title: "Навыки и Инструменты", frontend: "Frontend", design: "Дизайн", tools: "Инструменты", toolsList: "Git, Адаптивный дизайн, Обучение" },
        projects: { title: "Проекты" },
        blog: { title: "Последние мысли" },
        comments: { title: "Комментарии", subtitle: "Оставьте мне сообщение!", namePlaceholder: "Ваше имя", textPlaceholder: "Напишите сообщение...", save: "Отправить", noComments: "Комментариев пока нет. Будьте первым!" },
        contact: { title: "Свяжитесь со мной", subtitle: "Открыт для сотрудничества и интересных бесед.", rights: "Все права защищены." }
    },
    uz: {
        nav: { about: "Men haqimda", skills: "Ko'nikmalar", projects: "Loyihalar", blog: "Blog", comments: "Sharhlar", contact: "Aloqa" },
        hero: { subtitle: "Salom, men", role: "Veb-dizayner va CS talabasi", tagline: "Toza, minimalist va insonlarga qaratilgan raqamli tajribalarni yarataman.", projects: "Loyihalarni ko'rish", blog: "Blogni o'qish" },
        about: { title: "Men haqimda", text1: "Men matematika va kompyuter fanlari talabasi, veb-dizayn va frontend dasturlashga qiziqaman. Men shunchaki kod yozmayman; men shaxsiy brendlar va mazmunli raqamli makonlar yarataman.", text2: "Mening yo'lim qiziqish bilan boshqariladi — xoh u psixologiyani o'rganish, xoh o'z-o'zini rivojlantirish yoki shaxsiy kundalik yuritish bo'lsin. Men doimiy o'rganishga va tartibli, chiroyli narsalarni yaratishga ishonaman." },
        skills: { title: "Ko'nikmalar va Asboblar", frontend: "Frontend", design: "Dizayn", tools: "Asboblar", toolsList: "Git, Moslashuvchan dizayn, O'qitish" },
        projects: { title: "Loyihalar" },
        blog: { title: "So'nggi fikrlar" },
        comments: { title: "Sharhlar", subtitle: "Menga xabar qoldiring!", namePlaceholder: "Ismingiz", textPlaceholder: "Xabaringizni yozing...", save: "Yuborish", noComments: "Xozircha sharhlar yo'q. Birinchi bo'ling!" },
        contact: { title: "Bog'lanish", subtitle: "Hamkorlik va qiziqarli suhbatlar uchun ochiqman.", rights: "Barcha huquqlar himoyalangan." }
    }
};

// Localized Content Data
const contentData = {
    en: {
        projects: [
            { title: "To-Do List Web App", description: "A functional task management application with local storage support and task filtering.", tags: ["HTML", "CSS", "JavaScript"] },
            { title: "Personal Portfolio V1", description: "The first iteration of my personal website, focusing on clean design and performance.", tags: ["VS Code", "Figma", "Design"] },
            { title: "Weather Dashboard", description: "Real-time weather application consuming public APIs to display forecast data.", tags: ["API", "Fetch", "Async/Await"] }
        ],
        blog: [
            { title: "Why I Love Minimalist Design", date: "Dec 24, 2025", preview: "Minimalism isn't just about using less; it's about making room for what truly matters..." },
            { title: "My Journey into Computer Science", date: "Nov 15, 2025", preview: "From solving math problems to building digital logic. Here is how I started coding..." }
        ]
    },
    ru: {
        projects: [
            { title: "To-Do Список Задач", description: "Функциональное приложение для управления задачами с поддержкой локального хранилища и фильтрацией.", tags: ["HTML", "CSS", "JavaScript"] },
            { title: "Личное Портфолио V1", description: "Первая итерация моего личного веб-сайта, с фокусом на чистый дизайн и производительность.", tags: ["VS Code", "Figma", "Design"] },
            { title: "Панель Погоды", description: "Приложение погоды в реальном времени, использующее публичные API для отображения прогноза.", tags: ["API", "Fetch", "Async/Await"] }
        ],
        blog: [
            { title: "Почему я люблю минимализм", date: "24 дек. 2025", preview: "Минимализм — это не просто использование меньшего; это освобождение места для того, что действительно важно..." },
            { title: "Мой путь в Computer Science", date: "15 нояб. 2025", preview: "От решения математических задач до создания цифровой логики. Как я начал кодить..." }
        ]
    },
    uz: {
        projects: [
            { title: "To-Do List Ilovasi", description: "Mahalliy saqlash va vazifalarni filtrlash imkoniyatiga ega funksional vazifalarni boshqarish ilovasi.", tags: ["HTML", "CSS", "JavaScript"] },
            { title: "Shaxsiy Portfolio V1", description: "Shaxsiy veb-saytimning birinchi versiyasi, toza dizayn va ishlashga qaratilgan.", tags: ["VS Code", "Figma", "Design"] },
            { title: "Ob-havo Paneli", description: "Ommaviy API lardan foydalangan holda real vaqt rejimidagi ob-havo ilovasi.", tags: ["API", "Fetch", "Async/Await"] }
        ],
        blog: [
            { title: "Nega men minimalist dizaynni yaxshi ko'raman", date: "24 Dek, 2025", preview: "Minimalizm nafaqat kamroq narsani ishlatish; bu haqiqatan ham muhim narsalar uchun joy ajratishdir..." },
            { title: "Computer Science sari yo'lim", date: "15 Noy, 2025", preview: "Matematik masalalarni yechishdan raqamli mantiqni qurishgacha. Dasturlashni qanday boshladim..." }
        ]
    }
};

let currentLang = localStorage.getItem('lang') || 'en';

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    yearSpan.textContent = new Date().getFullYear();
    setLanguage(currentLang);
    loadComments();
});

// Implementation of Translations
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);

    // Update static text
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let text = translations[lang];
        keys.forEach(k => text = text ? text[k] : null);
        if (text) element.textContent = text;
    });

    // Update attributes like placeholder
    document.querySelectorAll('[data-placeholder]').forEach(element => {
        const key = element.getAttribute('data-placeholder');
        const keys = key.split('.');
        let text = translations[lang];
        keys.forEach(k => text = text ? text[k] : null);
        if (text) element.placeholder = text;
    });

    // Update buttons state
    langBtns.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Re-render dynamic content
    renderProjects();
    renderBlog();
    loadComments(); // Re-render comments to update "No comments" text if needed
}

function renderProjects() {
    const data = contentData[currentLang].projects;
    projectsContainer.innerHTML = data.map(project => `
        <article class="card">
            <div class="card-content">
                <h3 class="card-title">${project.title}</h3>
                <p class="card-desc">${project.description}</p>
                <div class="card-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </article>
    `).join('');
}

function renderBlog() {
    const data = contentData[currentLang].blog;
    blogContainer.innerHTML = data.map(post => `
        <article class="card">
            <div class="card-content">
                <h3 class="card-title">${post.title}</h3>
                <div class="diary-date">${post.date}</div>
                <p class="card-desc">${post.preview}</p>
                <a href="#" class="btn-secondary" style="border:none; padding:0; color:var(--accent-color)">Read More &rarr;</a>
            </div>
        </article>
    `).join('');
}

// Comments Functionality
function saveComment() {
    const name = commentNameInput.value.trim();
    const text = commentTextInput.value.trim();
    
    if (!name || !text) return alert("Please fill in both name and message!");

    const comment = {
        id: Date.now(),
        name: name,
        text: text,
        date: new Date().toLocaleString()
    };

    const comments = JSON.parse(localStorage.getItem('siteComments')) || [];
    comments.unshift(comment); // Add new comment to the top
    localStorage.setItem('siteComments', JSON.stringify(comments));
    
    commentNameInput.value = '';
    commentTextInput.value = '';
    loadComments();
}

function loadComments() {
    const comments = JSON.parse(localStorage.getItem('siteComments')) || [];
    
    if (comments.length === 0) {
        const noCommentsText = translations[currentLang].comments.noComments;
        commentsList.innerHTML = `<p style="color:var(--text-secondary); text-align:center;">${noCommentsText}</p>`;
        return;
    }

    commentsList.innerHTML = comments.map(comment => `
        <div class="comment-item" data-id="${comment.id}">
            <div class="comment-header">
                <div class="comment-info">
                    <span class="comment-author">${comment.name}</span>
                    <span class="comment-date">${comment.date}</span>
                </div>
                <button class="delete-btn" aria-label="Delete comment">&times;</button>
            </div>
            <div class="comment-text">${comment.text}</div>
        </div>
    `).join('');
}

function deleteComment(id) {
    let comments = JSON.parse(localStorage.getItem('siteComments')) || [];
    comments = comments.filter(comment => comment.id !== id);
    localStorage.setItem('siteComments', JSON.stringify(comments));
    loadComments();
}

// Event Listeners
saveCommentBtn.addEventListener('click', saveComment);

commentsList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const id = Number(e.target.closest('.comment-item').dataset.id);
        deleteComment(id);
    }
});

// Language Switcher Events
langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        setLanguage(btn.getAttribute('data-lang'));
    });
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Theme Handling
let currentTheme = localStorage.getItem('theme') || 'dark';

function applyTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-mode');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    } else {
        document.body.classList.remove('light-mode');
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    }
}

// Init Theme
applyTheme(currentTheme);

themeToggleBtn.addEventListener('click', () => {
    const isLight = document.body.classList.contains('light-mode');
    const newTheme = isLight ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
});

// Clock Functionality
function updateClock() {
    const clockElement = document.getElementById('clock');
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-GB', { hour12: false }); // 24-hour format
    clockElement.textContent = timeString;
}

setInterval(updateClock, 1000);
updateClock(); // Initial call
