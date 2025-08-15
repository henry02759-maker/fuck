let currentUser = null;
let currentCourse = null;
let quizAnswers = [];

// Courses data
const coursesData = [
    {
        id: 1,
        title: 'JavaScript Fundamentals',
        description: 'Learn the basics of JavaScript programming',
        logo: '💻',
        notes: `JavaScript is a versatile programming language used for web development.

Key concepts:
• Variables and data types
• Functions and scope
• Objects and arrays
• DOM manipulation
• Event handling

JavaScript is essential for creating interactive web pages and modern web applications.`,
        quiz: [
            {
                question: 'What is JavaScript?',
                options: ['A programming language', 'A markup language', 'A database', 'An operating system'],
                correct: 0
            },
            {
                question: 'Which keyword is used to declare a variable in JavaScript?',
                options: ['var', 'let', 'const', 'All of the above'],
                correct: 3
            }
        ]
    },
    {
        id: 2,
        title: 'HTML & CSS Basics',
        description: 'Master the fundamentals of web markup and styling',
        logo: '🎨',
        notes: `HTML (HyperText Markup Language) structures web content.
CSS (Cascading Style Sheets) styles and layouts web pages.

HTML Elements:
• Headings (h1-h6)
• Paragraphs (p)
• Links (a)
• Images (img)
• Lists (ul, ol, li)

CSS Properties:
• Color and background
• Typography
• Layout (flexbox, grid)
• Positioning
• Responsive design`,
        quiz: [
            {
                question: 'What does HTML stand for?',
                options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink and Text Markup Language'],
                correct: 0
            },
            {
                question: 'Which CSS property is used to change text color?',
                options: ['font-color', 'text-color', 'color', 'foreground-color'],
                correct: 2
            }
        ]
    },
    {
        id: 3,
        title: 'Python Programming',
        description: 'Introduction to Python programming language',
        logo: '🐍',
        notes: `Python is a high-level, interpreted programming language.

Key Features:
• Simple and readable syntax
• Extensive standard library
• Cross-platform compatibility
• Object-oriented programming
• Dynamic typing

Common Uses:
• Web development
• Data analysis
• Machine learning
• Automation
• Scientific computing`,
        quiz: [
            {
                question: 'Python is named after which comedy group?',
                options: ['The Three Stooges', 'Monty Python', 'Saturday Night Live', 'The Marx Brothers'],
                correct: 1
            },
            {
                question: 'Which symbol is used for comments in Python?',
                options: ['//', '/* */', '#', '<!-- -->'],
                correct: 2
            }
        ]
    },
    {
        id: 4,
        title: 'Algebra Fundamentals',
        description: 'Master basic algebraic concepts and equations',
        logo: '📐',
        notes: `Algebra is the branch of mathematics dealing with symbols and rules for manipulating those symbols.

Key Topics:
• Variables and expressions
• Linear equations
• Quadratic equations
• Factoring
• Systems of equations
• Inequalities

Algebraic Rules:
• Distributive property: a(b + c) = ab + ac
• Commutative property: a + b = b + a
• Associative property: (a + b) + c = a + (b + c)

Solving equations involves isolating the variable using inverse operations.`,
        quiz: [
            {
                question: 'What is the solution to 2x + 5 = 13?',
                options: ['x = 4', 'x = 6', 'x = 8', 'x = 9'],
                correct: 0
            },
            {
                question: 'Which property states that a + b = b + a?',
                options: ['Distributive', 'Associative', 'Commutative', 'Identity'],
                correct: 2
            },
            {
                question: 'What is the factored form of x² - 9?',
                options: ['(x - 3)(x - 3)', '(x + 3)(x + 3)', '(x - 3)(x + 3)', 'Cannot be factored'],
                correct: 2
            }
        ]
    },
    {
        id: 5,
        title: 'Geometry Basics',
        description: 'Explore shapes, angles, and spatial relationships',
        logo: '📏',
        notes: `Geometry studies shapes, sizes, positions, angles, and dimensions.

Basic Shapes:
• Triangle: 3 sides, angles sum to 180°
• Square: 4 equal sides, 4 right angles
• Rectangle: 4 sides, opposite sides equal
• Circle: All points equidistant from center

Key Formulas:
• Area of rectangle: length × width
• Area of triangle: ½ × base × height
• Area of circle: π × radius²
• Circumference: 2π × radius

Pythagorean Theorem: a² + b² = c² (for right triangles)`,
        quiz: [
            {
                question: 'What is the sum of angles in a triangle?',
                options: ['90°', '180°', '270°', '360°'],
                correct: 1
            },
            {
                question: 'What is the area of a rectangle with length 8 and width 5?',
                options: ['13', '26', '40', '80'],
                correct: 2
            },
            {
                question: 'In a right triangle with legs 3 and 4, what is the hypotenuse?',
                options: ['5', '6', '7', '8'],
                correct: 0
            }
        ]
    },
    {
        id: 6,
        title: 'Biology Basics',
        description: 'Introduction to life sciences and living organisms',
        logo: '🧬',
        notes: `Biology is the study of living organisms and their interactions.

Levels of Organization:
• Cell → Tissue → Organ → Organ System → Organism
• Population → Community → Ecosystem → Biosphere

Cell Theory:
• All living things are made of cells
• Cells are the basic unit of life
• All cells come from existing cells

Types of Cells:
• Prokaryotic: No nucleus (bacteria)
• Eukaryotic: Has nucleus (plants, animals)

Life Processes: Growth, reproduction, metabolism, response to stimuli, homeostasis`,
        quiz: [
            {
                question: 'What is the basic unit of life?',
                options: ['Atom', 'Molecule', 'Cell', 'Tissue'],
                correct: 2
            },
            {
                question: 'Which type of cell has a nucleus?',
                options: ['Prokaryotic', 'Eukaryotic', 'Both', 'Neither'],
                correct: 1
            },
            {
                question: 'What process do plants use to make food?',
                options: ['Respiration', 'Digestion', 'Photosynthesis', 'Fermentation'],
                correct: 2
            }
        ]
    },
    {
        id: 7,
        title: 'Chemistry Fundamentals',
        description: 'Explore atoms, molecules, and chemical reactions',
        logo: '⚗️',
        notes: `Chemistry studies matter, its properties, and how it changes.

Atomic Structure:
• Protons: Positive charge, in nucleus
• Neutrons: No charge, in nucleus
• Electrons: Negative charge, orbit nucleus

Periodic Table:
• Elements arranged by atomic number
• Groups: Vertical columns (similar properties)
• Periods: Horizontal rows

Chemical Bonds:
• Ionic: Transfer of electrons
• Covalent: Sharing of electrons
• Metallic: Sea of electrons

Chemical Reactions involve breaking and forming bonds between atoms.`,
        quiz: [
            {
                question: 'What determines an element\'s identity?',
                options: ['Number of neutrons', 'Number of protons', 'Number of electrons', 'Atomic mass'],
                correct: 1
            },
            {
                question: 'What type of bond forms when electrons are shared?',
                options: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'],
                correct: 1
            },
            {
                question: 'What is the chemical symbol for water?',
                options: ['H2O', 'CO2', 'NaCl', 'CH4'],
                correct: 0
            }
        ]
    },
    {
        id: 8,
        title: 'Physics Principles',
        description: 'Understanding motion, forces, and energy',
        logo: '⚡',
        notes: `Physics studies matter, energy, and their interactions.

Newton's Laws:
1. Object at rest stays at rest unless acted upon by force
2. Force = mass × acceleration (F = ma)
3. For every action, there is an equal and opposite reaction

Types of Energy:
• Kinetic: Energy of motion
• Potential: Stored energy
• Thermal: Heat energy
• Electrical: Energy from electric charges

Wave Properties:
• Frequency: Number of waves per second
• Wavelength: Distance between wave peaks
• Amplitude: Wave height

Speed of light: 3 × 10⁸ m/s`,
        quiz: [
            {
                question: 'What is Newton\'s second law?',
                options: ['F = ma', 'E = mc²', 'v = d/t', 'P = mv'],
                correct: 0
            },
            {
                question: 'What type of energy does a moving car have?',
                options: ['Potential', 'Kinetic', 'Thermal', 'Chemical'],
                correct: 1
            },
            {
                question: 'What is the speed of light in a vacuum?',
                options: ['3 × 10⁶ m/s', '3 × 10⁷ m/s', '3 × 10⁸ m/s', '3 × 10⁹ m/s'],
                correct: 2
            }
        ]
    }
];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('signup-form').addEventListener('submit', handleSignup);
    document.getElementById('forgot-form').addEventListener('submit', handleForgotPassword);
}

function showSection(sectionId) {
    if ((sectionId === 'courses' || sectionId === 'course-detail' || sectionId === 'quiz' || sectionId === 'quiz-results') && !currentUser) {
        showNotification('Please login to access courses', 'error');
        sectionId = 'login';
    }
    
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    if (sectionId === 'courses' && currentUser) {
        loadCourses();
    }
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function checkAuthStatus() {
    auth.onAuthStateChanged((user) => {
        if (user) {
            currentUser = {
                id: user.uid,
                username: user.displayName || user.email.split('@')[0],
                email: user.email
            };
            updateNavigation(true);
            showSection('courses');
        } else {
            currentUser = null;
            updateNavigation(false);
        }
    });
}

function updateNavigation(isLoggedIn) {
    document.getElementById('login-link').style.display = isLoggedIn ? 'none' : 'block';
    document.getElementById('logout-link').style.display = isLoggedIn ? 'block' : 'none';
    document.getElementById('courses-link').style.display = isLoggedIn ? 'block' : 'none';
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    try {
        await auth.signInWithEmailAndPassword(email, password);
        showNotification('Login successful!');
        document.getElementById('login-form').reset();
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

async function handleSignup(e) {
    e.preventDefault();
    const username = document.getElementById('signup-username').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    
    if (!username || !email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    try {
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        await userCredential.user.updateProfile({ displayName: username });
        
        // Store user data in Firestore
        await db.collection('users').doc(userCredential.user.uid).set({
            username: username,
            email: email,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        showNotification('Account created successfully!');
        document.getElementById('signup-form').reset();
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

async function handleForgotPassword(e) {
    e.preventDefault();
    const email = document.getElementById('forgot-email').value.trim();
    
    if (!email) {
        showNotification('Please enter your email', 'error');
        return;
    }
    
    try {
        await auth.sendPasswordResetEmail(email);
        showNotification('Password reset email sent! Check your inbox.');
        document.getElementById('forgot-form').reset();
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

// Remove resetPassword function as Firebase handles this via email

async function logout() {
    try {
        await auth.signOut();
        showNotification('Logged out successfully!');
        showSection('home');
    } catch (error) {
        showNotification('Error logging out', 'error');
    }
}

function loadCourses() {
    if (!currentUser) {
        showNotification('Please login to access courses', 'error');
        showSection('login');
        return;
    }
    
    const coursesContainer = document.getElementById('courses-list');
    coursesContainer.innerHTML = coursesData.map(course => `
        <div class="course-card" onclick="loadCourse(${course.id})">
            <div class="course-logo">${course.logo}</div>
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <button class="btn btn-primary">View Course</button>
        </div>
    `).join('');
}

function loadCourse(courseId) {
    if (!currentUser) {
        showNotification('Please login to access courses', 'error');
        showSection('login');
        return;
    }
    
    const course = coursesData.find(c => c.id === courseId);
    
    if (!course) {
        showNotification('Course not found', 'error');
        return;
    }
    
    currentCourse = course;
    
    const courseContent = document.getElementById('course-content');
    courseContent.innerHTML = `
        <div class="course-content">
            <h2>${course.title}</h2>
            <p>${course.description}</p>
            
            <h3>Course Notes</h3>
            <div class="course-notes">${course.notes}</div>
            
            <div style="margin-top: 2rem;">
                <button class="btn btn-primary" onclick="startQuiz()">Take Quiz</button>
            </div>
        </div>
    `;
    
    showSection('course-detail');
}

function showCourseDetail() {
    if (currentCourse) {
        showSection('course-detail');
    }
}

function startQuiz() {
    if (!currentUser) {
        showNotification('Please login to take quizzes', 'error');
        showSection('login');
        return;
    }
    if (!currentCourse || !currentCourse.quiz) return;
    
    quizAnswers = new Array(currentCourse.quiz.length).fill(-1);
    
    const quizContent = document.getElementById('quiz-content');
    quizContent.innerHTML = `
        <div class="quiz-container">
            <h2>Quiz: ${currentCourse.title}</h2>
            <div id="quiz-questions">
                ${currentCourse.quiz.map((question, index) => `
                    <div class="question">
                        <h3>Question ${index + 1}: ${question.question}</h3>
                        <div class="options">
                            ${question.options.map((option, optionIndex) => `
                                <div class="option" onclick="selectAnswer(${index}, ${optionIndex})">
                                    ${option}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
            <button class="btn btn-primary" onclick="submitQuiz()" style="margin-top: 2rem;">Submit Quiz</button>
        </div>
    `;
    
    showSection('quiz');
}

function selectAnswer(questionIndex, answerIndex) {
    quizAnswers[questionIndex] = answerIndex;
    
    const questionDiv = document.querySelectorAll('.question')[questionIndex];
    const options = questionDiv.querySelectorAll('.option');
    
    options.forEach((option, index) => {
        option.classList.toggle('selected', index === answerIndex);
    });
}

function submitQuiz() {
    if (!currentUser) {
        showNotification('Please login to submit quiz', 'error');
        showSection('login');
        return;
    }
    if (quizAnswers.includes(-1)) {
        showNotification('Please answer all questions before submitting.', 'error');
        return;
    }
    
    let score = 0;
    const results = currentCourse.quiz.map((question, index) => {
        const correct = quizAnswers[index] === question.correct;
        if (correct) score++;
        return {
            question: question.question,
            userAnswer: quizAnswers[index],
            correctAnswer: question.correct,
            correct
        };
    });
    
    const percentage = Math.round((score / currentCourse.quiz.length) * 100);
    
    const quizResults = {
        score,
        total: currentCourse.quiz.length,
        percentage,
        results
    };
    
    showQuizResults(quizResults);
}

function showQuizResults(results) {
    const resultsContent = document.getElementById('results-content');
    resultsContent.innerHTML = `
        <div class="results-container">
            <div class="score-display">
                <h2>${results.percentage}%</h2>
                <p>You scored ${results.score} out of ${results.total}</p>
            </div>
            
            <h3>Detailed Results:</h3>
            ${results.results.map((result, index) => `
                <div class="result-item ${result.correct ? 'correct' : 'incorrect'}">
                    <strong>Question ${index + 1}:</strong> ${result.question}<br>
                    <strong>Your Answer:</strong> ${currentCourse.quiz[index].options[result.userAnswer]}<br>
                    ${!result.correct ? `<strong>Correct Answer:</strong> ${currentCourse.quiz[index].options[result.correctAnswer]}` : ''}
                </div>
            `).join('')}
        </div>
    `;
    
    showSection('quiz-results');
    showNotification(`Quiz completed! You scored ${results.percentage}%`);
}