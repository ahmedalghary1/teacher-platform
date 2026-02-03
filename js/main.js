/* ================================
   منصة تعليمية عربية - JavaScript محسّن
   ================================ */

// ============ إدارة البيانات المحلية ============

class LMS {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('lms_users')) || [];
        this.courses = JSON.parse(localStorage.getItem('lms_courses')) || [];
        this.enrollments = JSON.parse(localStorage.getItem('lms_enrollments')) || [];
        this.exams = JSON.parse(localStorage.getItem('lms_exams')) || [];
        this.examResults = JSON.parse(localStorage.getItem('lms_exam_results')) || [];
        this.notifications = JSON.parse(localStorage.getItem('lms_notifications')) || [];
        this.messages = JSON.parse(localStorage.getItem('lms_messages')) || [];
        this.currentUser = JSON.parse(sessionStorage.getItem('current_user')) || null;
        this.initDefaults();
        // تعيين البيانات الافتراضية فوراً في sessionStorage إذا لم تكن موجودة
        if (this.users.length > 0 && !this.currentUser) {
            // حفظ البيانات للتأكد من تحملها
            this.saveAllData();
        }
    }

    // تهيئة البيانات الافتراضية
    initDefaults() {
        if (this.users.length === 0) {
            // مستخدمون افتراضيون
            this.users = [
                {
                    id: 1,
                    name: 'د. أحمد محمود',
                    email: 'ahmed@example.com',
                    password: '123456',
                    role: 'teacher',
                    avatar: '👨‍🏫',
                    bio: 'متخصص في الرياضيات وعلوم البرمجة',
                    joinDate: '2025-01-15',
                    totalStudents: 135,
                    avgRating: 4.8
                },
                {
                    id: 2,
                    name: 'محمد علي',
                    email: 'student1@example.com',
                    password: '123456',
                    role: 'student',
                    avatar: '👦',
                    joinDate: '2025-06-01',
                    completedCourses: 2,
                    enrolledCourses: [1, 2]
                },
                {
                    id: 3,
                    name: 'فاطمة محمد',
                    email: 'student2@example.com',
                    password: '123456',
                    role: 'student',
                    avatar: '👧',
                    joinDate: '2025-06-05',
                    completedCourses: 1,
                    enrolledCourses: [1, 3]
                }
            ];
            this.saveUsers();
        }

        if (this.courses.length === 0) {
            this.courses = [
                {
                    id: 1,
                    title: 'أساسيات البرمجة بلغة JavaScript',
                    description: 'تعلم أساسيات لغة البرمجة JavaScript من الصفر بطريقة سهلة وممتعة',
                    instructor: 1,
                    image: '📱',
                    price: 0,
                    category: 'برمجة',
                    level: 'مبتدئ',
                    lessons: [
                        { id: 1, title: 'مقدمة عن البرمجة', videoUrl: 'https://www.youtube.com/embed/gSRRvqcKz58', duration: 12, completed: false },
                        { id: 2, title: 'المتغيرات والأنواع', videoUrl: 'https://www.youtube.com/embed/gSRRvqcKz58', duration: 15, completed: false },
                        { id: 3, title: 'الحلقات والشروط', videoUrl: 'https://www.youtube.com/embed/gSRRvqcKz58', duration: 18, completed: false }
                    ],
                    rating: 4.8,
                    students: 45,
                    createdDate: '2025-01-01'
                },
                {
                    id: 2,
                    title: 'الرياضيات المتقدمة للمرحلة الثانوية',
                    description: 'شرح مفصل للمواضيع المهمة في الرياضيات مع حل الأمثلة العملية',
                    instructor: 1,
                    image: '📐',
                    price: 50,
                    category: 'رياضيات',
                    level: 'متوسط',
                    lessons: [
                        { id: 1, title: 'الدوال الجبرية', videoUrl: 'https://www.youtube.com/embed/gSRRvqcKz58', duration: 20, completed: false },
                        { id: 2, title: 'التفاضل والتكامل', videoUrl: 'https://www.youtube.com/embed/gSRRvqcKz58', duration: 25, completed: false }
                    ],
                    rating: 4.9,
                    students: 32,
                    createdDate: '2025-01-05'
                },
                {
                    id: 3,
                    title: 'اللغة الإنجليزية للمبتدئين',
                    description: 'دورة شاملة تغطي أساسيات اللغة الإنجليزية مع تطبيقات عملية يومية',
                    instructor: 1,
                    image: '🌐',
                    price: 0,
                    category: 'لغات',
                    level: 'مبتدئ',
                    lessons: [
                        { id: 1, title: 'الحروف والنطق', videoUrl: 'https://www.youtube.com/embed/gSRRvqcKz58', duration: 15, completed: false }
                    ],
                    rating: 4.7,
                    students: 58,
                    createdDate: '2025-01-10'
                }
            ];
            this.saveCourses();
        }
        
        // حفظ جميع البيانات الافتراضية
        this.saveAllData();
    }

    // تسجيل دخول
    login(email, password) {
        if (!email || !password) {
            return { success: false, message: 'يرجى إدخال البريد الإلكتروني وكلمة المرور' };
        }
        
        const user = this.users.find(u => u.email.trim().toLowerCase() === email.trim().toLowerCase() && u.password === password);
        if (user) {
            this.currentUser = { ...user };
            sessionStorage.setItem('current_user', JSON.stringify(this.currentUser));
            localStorage.setItem('last_login', new Date().toISOString());
            return { success: true, user };
        }
        return { success: false, message: 'بيانات دخول غير صحيحة - تحقق من البريد والكلمة المرورية' };
    }

    // تسجيل حساب - يقبل parameters منفصلة أو object
    register(name, email, password, role) {
        // إذا تم تمرير object واحد بدلاً من parameters منفصلة
        if (typeof name === 'object') {
            const data = name;
            name = data.name;
            email = data.email;
            password = data.password;
            role = data.role;
        }

        // التحقق من البيانات المدخلة
        if (!name || !email || !password || !role) {
            return { success: false, message: 'يرجى ملء جميع الحقول المطلوبة' };
        }

        if (!email.includes('@')) {
            return { success: false, message: 'البريد الإلكتروني غير صحيح' };
        }

        if (password.length < 6) {
            return { success: false, message: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' };
        }

        const exists = this.users.find(u => u.email.trim().toLowerCase() === email.trim().toLowerCase());
        if (exists) {
            return { success: false, message: 'البريد الإلكتروني موجود بالفعل - استخدم بريد آخر' };
        }

        const newUser = {
            id: this.users.length + 1,
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: password,
            role: role,
            avatar: role === 'teacher' ? '👨‍🏫' : '👨‍🎓',
            bio: '',
            joinDate: new Date().toISOString().split('T')[0],
            completedCourses: 0,
            enrolledCourses: []
        };

        this.users.push(newUser);
        this.saveUsers();
        return { success: true, user: newUser };
    }

    // تسجيل خروج
    logout() {
        this.currentUser = null;
        sessionStorage.removeItem('current_user');
    }

    // الحصول على كورس بـ ID
    getCourse(courseId) {
        return this.courses.find(c => c.id === courseId);
    }

    // الحصول على كورسات المعلم
    getTeacherCourses(teacherId) {
        return this.courses.filter(c => c.instructor === teacherId);
    }

    // الحصول على كورسات الطالب
    getStudentCourses(studentId) {
        const enrollments = this.enrollments.filter(e => e.studentId === studentId);
        return enrollments.map(e => this.getCourse(e.courseId)).filter(c => c);
    }

    // الاشتراك في كورس
    enrollCourse(studentId, courseId) {
        const exists = this.enrollments.find(e => e.studentId === studentId && e.courseId === courseId);
        if (exists) return { success: false, message: 'أنت مشترك بالفعل' };
        
        this.enrollments.push({
            id: Date.now(),
            studentId,
            courseId,
            enrollDate: new Date().toISOString().split('T')[0],
            progress: 0
        });
        this.saveEnrollments();
        return { success: true };
    }

    // إكمال درس
    completeLesson(studentId, courseId, lessonId) {
        const course = this.getCourse(courseId);
        if (course) {
            const lesson = course.lessons.find(l => l.id === lessonId);
            if (lesson) {
                lesson.completed = true;
                this.saveCourses();
                return { success: true };
            }
        }
        return { success: false };
    }

    // إنشاء كورس
    createCourse(data) {
        const newCourse = {
            id: this.courses.length + 1,
            ...data,
            createdDate: new Date().toISOString().split('T')[0],
            lessons: []
        };
        this.courses.push(newCourse);
        this.saveCourses();
        return newCourse;
    }

    // إنشاء امتحان
    createExam(data) {
        const newExam = {
            id: Date.now(),
            ...data,
            createdDate: new Date().toISOString().split('T')[0],
            questions: []
        };
        this.exams.push(newExam);
        this.saveExams();
        return newExam;
    }

    // إضافة سؤال
    addQuestion(examId, question) {
        const exam = this.exams.find(e => e.id === examId);
        if (exam) {
            question.id = Date.now();
            exam.questions.push(question);
            this.saveExams();
            return question;
        }
        return null;
    }

    // تقديم امتحان
    submitExam(studentId, examId, answers) {
        const exam = this.exams.find(e => e.id === examId);
        if (!exam) return null;

        let score = 0;
        const results = [];

        exam.questions.forEach((q, idx) => {
            const isCorrect = answers[idx] === q.correctAnswer;
            if (isCorrect) score += 100 / exam.questions.length;
            results.push({
                questionId: q.id,
                userAnswer: answers[idx],
                correct: isCorrect
            });
        });

        const result = {
            id: Date.now(),
            studentId,
            examId,
            score: Math.round(score),
            results,
            submittedDate: new Date().toISOString()
        };

        this.examResults.push(result);
        this.saveExamResults();
        return result;
    }

    // الحصول على نتائج طالب
    getStudentExamResults(studentId) {
        return this.examResults.filter(r => r.studentId === studentId);
    }

    // الحصول على طلاب المعلم
    getTeacherStudents(teacherId) {
        const courses = this.getTeacherCourses(teacherId);
        const courseIds = courses.map(c => c.id);
        const enrolledStudents = this.enrollments.filter(e => courseIds.includes(e.courseId));
        return enrolledStudents.map(e => this.users.find(u => u.id === e.studentId)).filter(u => u);
    }

    // إضافة إشعار
    addNotification(userId, message, type = 'info') {
        const notification = {
            id: Date.now(),
            userId,
            message,
            type,
            read: false,
            createdDate: new Date().toISOString()
        };
        this.notifications.push(notification);
        this.saveNotifications();
        return notification;
    }

    // إرسال رسالة
    sendMessage(fromId, toId, message) {
        const msg = {
            id: Date.now(),
            fromId,
            toId,
            message,
            read: false,
            sentDate: new Date().toISOString()
        };
        this.messages.push(msg);
        this.saveMessages();
        return msg;
    }

    // حفظ البيانات
    saveUsers() {
        localStorage.setItem('lms_users', JSON.stringify(this.users));
    }
    saveCourses() {
        localStorage.setItem('lms_courses', JSON.stringify(this.courses));
    }
    saveEnrollments() {
        localStorage.setItem('lms_enrollments', JSON.stringify(this.enrollments));
    }
    saveExams() {
        localStorage.setItem('lms_exams', JSON.stringify(this.exams));
    }
    saveExamResults() {
        localStorage.setItem('lms_exam_results', JSON.stringify(this.examResults));
    }
    saveNotifications() {
        localStorage.setItem('lms_notifications', JSON.stringify(this.notifications));
    }
    saveMessages() {
        localStorage.setItem('lms_messages', JSON.stringify(this.messages));
    }

    // حفظ جميع البيانات
    saveAllData() {
        this.saveUsers();
        this.saveCourses();
        this.saveEnrollments();
        this.saveExams();
        this.saveExamResults();
        this.saveNotifications();
        this.saveMessages();
    }
}

// ============ إدارة المظهر (Dark Mode) ============

class ThemeManager {
    constructor() {
        this.isDark = localStorage.getItem('theme') === 'dark';
        this.init();
    }

    init() {
        if (this.isDark) {
            document.body.classList.add('dark-mode');
        }
    }

    toggle() {
        this.isDark = !this.isDark;
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
        return this.isDark;
    }
}

// ============ Validation ============

class FormValidator {
    static validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    static validatePassword(password) {
        return password.length >= 6;
    }

    static validateRequired(value) {
        return value && value.trim().length > 0;
    }

    static validatePasswordStrength(password) {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    }
}

// ============ التنبيهات ============

function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            ${type === 'success' ? '<i class="fas fa-check-circle"></i>' : ''}
            ${type === 'error' ? '<i class="fas fa-exclamation-circle"></i>' : ''}
            ${type === 'warning' ? '<i class="fas fa-exclamation-triangle"></i>' : ''}
            ${type === 'info' ? '<i class="fas fa-info-circle"></i>' : ''}
            <span>${message}</span>
        </div>
    `;

    if (!document.querySelector('.toast-container')) {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    document.querySelector('.toast-container').appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ============ Utility Functions ============

const Utils = {
    formatDate: (date) => {
        const d = new Date(date);
        return d.toLocaleDateString('ar-SA');
    },

    formatTime: (minutes) => {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return hours > 0 ? `${hours}س ${mins}د` : `${mins}د`;
    },

    truncate: (text, length) => {
        return text.length > length ? text.substring(0, length) + '...' : text;
    },

    animateCounter: (element, target, duration = 2000) => {
        let current = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    },

    getInitials: (name) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    },

// ============ Sidebar Manager ============

class SidebarManager {
    constructor() {
        this.sidebarWrapper = null;
        this.sidebarToggleBtn = null;
        this.sidebarOverlay = null;
        this.isOpen = window.innerWidth > 992;
        this.isCollapsed = false;
        this.initSidebar();
    }

    initSidebar() {
        // Check if sidebar already exists to avoid duplicates
        if (document.querySelector('.sidebar-wrapper')) {
            this.sidebarWrapper = document.querySelector('.sidebar-wrapper');
            this.setupSidebarEvents();
            return;
        }

        // Create sidebar HTML
        const sidebarHTML = this.createSidebarHTML();
        document.body.insertAdjacentHTML('afterbegin', sidebarHTML);

        this.sidebarWrapper = document.querySelector('.sidebar-wrapper');
        this.sidebarToggleBtn = document.querySelector('.sidebar-toggle-btn');
        this.sidebarOverlay = document.querySelector('.sidebar-overlay');

        this.setupSidebarEvents();
        this.updateActiveLink();
        this.handleResponsive();
    }

    createSidebarHTML() {
        const user = lms.currentUser;
        const userName = user?.name || 'المستخدم';
        const userRole = user?.role === 'teacher' ? 'معلم' : 'طالب';
        const userAvatar = user?.avatar || '👤';

        return `
            <div class="sidebar-overlay"></div>
            <aside class="sidebar-wrapper">
                <div class="sidebar-header">
                    <a href="index.html" class="sidebar-brand">
                        <i class="fas fa-graduation-cap"></i>
                        <span>أكاديميتي</span>
                    </a>
                    <button class="sidebar-close-btn" type="button">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <nav>
                    <ul class="sidebar-menu">
                        <li class="sidebar-menu-item">
                            <a href="index.html" class="sidebar-menu-link">
                                <i class="fas fa-home"></i>
                                <span>الرئيسية</span>
                            </a>
                        </li>
                        <li class="sidebar-menu-item">
                            <a href="${user?.role === 'teacher' ? 'dashboard-teacher.html' : 'dashboard-student.html'}" class="sidebar-menu-link">
                                <i class="fas fa-tachometer-alt"></i>
                                <span>لوحة التحكم</span>
                            </a>
                        </li>
                        <li class="sidebar-menu-item">
                            <a href="profile.html" class="sidebar-menu-link">
                                <i class="fas fa-user-circle"></i>
                                <span>الملف الشخصي</span>
                            </a>
                        </li>
                        <li class="sidebar-menu-item">
                            <a href="notifications.html" class="sidebar-menu-link">
                                <i class="fas fa-bell"></i>
                                <span>الإشعارات</span>
                                <div class="sidebar-badge" id="notificationBadge" style="display: none;">0</div>
                            </a>
                        </li>
                        ${user?.role === 'student' ? `
                        <li class="sidebar-menu-item">
                            <a href="certificates.html" class="sidebar-menu-link">
                                <i class="fas fa-award"></i>
                                <span>الشهادات</span>
                            </a>
                        </li>
                        ` : ''}
                        <li class="sidebar-menu-item">
                            <a href="support.html" class="sidebar-menu-link">
                                <i class="fas fa-life-ring"></i>
                                <span>الدعم والمساعدة</span>
                            </a>
                        </li>
                        <li class="sidebar-menu-item">
                            <a href="about.html" class="sidebar-menu-link">
                                <i class="fas fa-info-circle"></i>
                                <span>عن المنصة</span>
                            </a>
                        </li>
                    </ul>
                </nav>

                <div class="sidebar-divider"></div>

                <div class="sidebar-footer">
                    <div class="user-info">
                        <div class="user-avatar">${userAvatar}</div>
                        <div>
                            <div class="user-name">${userName}</div>
                            <div class="user-role">${userRole}</div>
                        </div>
                    </div>
                    <button class="sidebar-logout-btn" onclick="logout()">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>تسجيل خروج</span>
                    </button>
                </div>
            </aside>

            <button class="sidebar-toggle-btn" id="sidebarToggleBtn" type="button">
                <i class="fas fa-bars"></i>
            </button>
        `;
    }

    setupSidebarEvents() {
        const closeBtn = document.querySelector('.sidebar-close-btn');
        const toggleBtn = document.querySelector('.sidebar-toggle-btn');
        const overlay = document.querySelector('.sidebar-overlay');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeSidebar());
        }

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggleSidebar());
        }

        if (overlay) {
            overlay.addEventListener('click', () => this.closeSidebar());
        }

        // Close sidebar when clicking a link
        const menuLinks = document.querySelectorAll('.sidebar-menu-link');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 992) {
                    this.closeSidebar();
                }
            });
        });

        window.addEventListener('resize', () => this.handleResponsive());
    }

    toggleSidebar() {
        if (this.isOpen) {
            this.closeSidebar();
        } else {
            this.openSidebar();
        }
    }

    openSidebar() {
        if (!this.sidebarWrapper) return;
        this.sidebarWrapper.classList.remove('closed');
        const overlay = document.querySelector('.sidebar-overlay');
        if (overlay && window.innerWidth <= 992) {
            overlay.classList.add('active');
        }
        this.isOpen = true;
    }

    closeSidebar() {
        if (!this.sidebarWrapper) return;
        if (window.innerWidth <= 992) {
            this.sidebarWrapper.classList.add('closed');
            const overlay = document.querySelector('.sidebar-overlay');
            if (overlay) {
                overlay.classList.remove('active');
            }
            this.isOpen = false;
        }
    }

    toggleCollapse() {
        if (!this.sidebarWrapper) return;
        this.sidebarWrapper.classList.toggle('collapsed');
        this.isCollapsed = !this.isCollapsed;
        localStorage.setItem('sidebar_collapsed', this.isCollapsed);
    }

    handleResponsive() {
        if (!this.sidebarWrapper) return;
        const isMobile = window.innerWidth <= 992;

        if (!isMobile) {
            this.sidebarWrapper.classList.remove('closed');
            const overlay = document.querySelector('.sidebar-overlay');
            if (overlay) {
                overlay.classList.remove('active');
            }
            this.isOpen = true;
        }
    }

    updateActiveLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const menuLinks = document.querySelectorAll('.sidebar-menu-link');

        menuLinks.forEach(link => {
            const href = link.getAttribute('href').split('/').pop();
            if (href === currentPath) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    updateNotificationBadge(count) {
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            if (count > 0) {
                badge.textContent = count > 99 ? '99+' : count;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        }
    }
}

// Initialize sidebar on page load
document.addEventListener('DOMContentLoaded', () => {
    if (lms.currentUser) {
        const sidebarManager = new SidebarManager();
        // Store as global for access from other scripts
        window.sidebarManager = sidebarManager;
    }
});

    getAvatarColor: (index) => {
        const colors = ['#6366f1', '#a855f7', '#06d6a0', '#f59e0b', '#ef4444'];
        return colors[index % colors.length];
    }
};

// ============ Global Instances ============

const lms = new LMS();
const themeManager = new ThemeManager();

// ============ Theme Toggle ============

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const isDark = themeManager.toggle();
            themeToggle.textContent = isDark ? '☀️' : '🌙';
        });
    }

    // Initialize theme toggle icon
    if (themeToggle) {
        themeToggle.textContent = themeManager.isDark ? '☀️' : '🌙';
    }

    // Animate elements on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    });

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
});

// Export للاستخدام في الملفات الأخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LMS, ThemeManager, FormValidator, Utils, SidebarManager };
}
