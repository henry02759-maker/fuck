const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// Initialize data files
const initializeData = () => {
    const users = { users: [] };
    const courses = {
        courses: [
            {
                id: 1,
                title: "JavaScript Fundamentals",
                description: "Master modern JavaScript programming from basics to advanced concepts",
                logo: "🟨",
                notes: "Variables & Data Types:\n• let, const, var - scope and hoisting\n• Primitive types: string, number, boolean, null, undefined\n• Objects and arrays\n\nFunctions:\n• Function declarations vs expressions\n• Arrow functions and this binding\n• Higher-order functions\n• Closures and scope\n\nDOM Manipulation:\n• Selecting elements\n• Event handling\n• Creating and modifying elements\n• Form validation",
                quiz: [
                    { question: "What keyword is used to declare a constant?", options: ["var", "let", "const", "static"], correct: 2 },
                    { question: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], correct: 0 },
                    { question: "What is the output of: console.log(typeof null)?", options: ["null", "undefined", "object", "boolean"], correct: 2 },
                    { question: "Which method is used to remove the last element from an array?", options: ["pop()", "push()", "shift()", "slice()"], correct: 0 },
                    { question: "What does '===' operator check?", options: ["Value only", "Type only", "Both value and type", "Reference only"], correct: 2 }
                ]
            },
            {
                id: 2,
                title: "HTML & CSS Mastery",
                description: "Complete guide to modern HTML5 and CSS3 development",
                logo: "🎨",
                notes: "HTML5 Structure:\n• Semantic elements: header, nav, main, section, article\n• Forms and input types\n• Accessibility attributes\n• Meta tags and SEO\n\nCSS3 Styling:\n• Selectors: class, id, pseudo-classes\n• Box Model: margin, padding, border\n• Flexbox: flex-direction, justify-content, align-items\n• Grid: grid-template, grid-area\n• Responsive design with media queries\n• Animations and transitions",
                quiz: [
                    { question: "Which HTML tag is used for the largest heading?", options: ["<h6>", "<h1>", "<header>", "<title>"], correct: 1 },
                    { question: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], correct: 1 },
                    { question: "Which CSS property is used to change text color?", options: ["font-color", "text-color", "color", "foreground-color"], correct: 2 },
                    { question: "What is the default display value for a div element?", options: ["inline", "block", "inline-block", "flex"], correct: 1 },
                    { question: "Which CSS unit is relative to the font-size of the element?", options: ["px", "em", "pt", "cm"], correct: 1 }
                ]
            },
            {
                id: 3,
                title: "React Development",
                description: "Build modern web applications with React and hooks",
                logo: "⚛️",
                notes: "React Fundamentals:\n• Components and JSX\n• Props and state management\n• Event handling\n• Conditional rendering\n\nReact Hooks:\n• useState for state management\n• useEffect for side effects\n• useContext for global state\n• Custom hooks\n\nAdvanced Concepts:\n• Component lifecycle\n• Error boundaries\n• Performance optimization\n• Testing React components",
                quiz: [
                    { question: "What is JSX?", options: ["JavaScript XML", "Java Syntax Extension", "JSON Extended", "JavaScript Extension"], correct: 0 },
                    { question: "Which hook is used for state management in functional components?", options: ["useEffect", "useState", "useContext", "useReducer"], correct: 1 },
                    { question: "What does the useEffect hook replace from class components?", options: ["constructor", "render", "componentDidMount", "setState"], correct: 2 },
                    { question: "How do you pass data from parent to child component?", options: ["state", "props", "context", "refs"], correct: 1 },
                    { question: "What is the virtual DOM?", options: ["Real DOM copy", "JavaScript representation of DOM", "Browser API", "CSS framework"], correct: 1 }
                ]
            },
            {
                id: 4,
                title: "Node.js Backend",
                description: "Server-side development with Node.js and Express",
                logo: "🟢",
                notes: "Node.js Basics:\n• Event-driven architecture\n• Modules and npm\n• File system operations\n• Asynchronous programming\n\nExpress Framework:\n• Routing and middleware\n• Request and response handling\n• Error handling\n• Static file serving\n\nDatabase Integration:\n• MongoDB with Mongoose\n• SQL databases\n• Authentication and authorization\n• RESTful API design",
                quiz: [
                    { question: "What is Node.js?", options: ["JavaScript framework", "JavaScript runtime", "Database", "Web browser"], correct: 1 },
                    { question: "Which method is used to create a server in Node.js?", options: ["http.createServer()", "server.create()", "node.server()", "express.server()"], correct: 0 },
                    { question: "What does npm stand for?", options: ["Node Package Manager", "New Project Manager", "Network Protocol Manager", "Node Program Manager"], correct: 0 },
                    { question: "Which HTTP method is used to retrieve data?", options: ["POST", "PUT", "GET", "DELETE"], correct: 2 },
                    { question: "What is middleware in Express?", options: ["Database layer", "Function that executes during request-response cycle", "Frontend framework", "Testing tool"], correct: 1 }
                ]
            },
            {
                id: 5,
                title: "Python Programming",
                description: "Learn Python from basics to advanced data structures",
                logo: "🐍",
                notes: "Python Basics:\n• Variables and data types\n• Control structures: if, for, while\n• Functions and modules\n• Exception handling\n\nData Structures:\n• Lists, tuples, dictionaries, sets\n• List comprehensions\n• Lambda functions\n• Generators and iterators\n\nObject-Oriented Programming:\n• Classes and objects\n• Inheritance and polymorphism\n• Decorators\n• File I/O operations",
                quiz: [
                    { question: "Which of the following is the correct way to define a function in Python?", options: ["function myFunc():", "def myFunc():", "func myFunc():", "define myFunc():"], correct: 1 },
                    { question: "What is the output of: print(type([]))", options: ["<class 'array'>", "<class 'list'>", "<class 'tuple'>", "<class 'dict'>"], correct: 1 },
                    { question: "Which keyword is used to create a class in Python?", options: ["class", "Class", "def", "object"], correct: 0 },
                    { question: "What does the 'self' parameter represent in Python?", options: ["Global variable", "Instance of the class", "Function parameter", "Module reference"], correct: 1 },
                    { question: "Which method is called when an object is created?", options: ["__init__", "__new__", "__create__", "__start__"], correct: 0 }
                ]
            },
            {
                id: 6,
                title: "Database Design",
                description: "Master SQL and database design principles",
                logo: "🗄️",
                notes: "Database Fundamentals:\n• Relational database concepts\n• Tables, rows, and columns\n• Primary and foreign keys\n• Normalization (1NF, 2NF, 3NF)\n\nSQL Operations:\n• SELECT, INSERT, UPDATE, DELETE\n• JOINs: INNER, LEFT, RIGHT, FULL\n• Aggregate functions: COUNT, SUM, AVG\n• Subqueries and views\n\nAdvanced Topics:\n• Indexing and performance\n• Stored procedures\n• Triggers\n• Database security",
                quiz: [
                    { question: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"], correct: 0 },
                    { question: "Which SQL command is used to retrieve data?", options: ["GET", "SELECT", "FETCH", "RETRIEVE"], correct: 1 },
                    { question: "What is a primary key?", options: ["First column in table", "Unique identifier for each row", "Foreign key reference", "Index column"], correct: 1 },
                    { question: "Which JOIN returns all rows from both tables?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"], correct: 3 },
                    { question: "What is normalization?", options: ["Data backup process", "Organizing data to reduce redundancy", "Creating indexes", "Data encryption"], correct: 1 }
                ]
            },
            {
                id: 7,
                title: "Machine Learning",
                description: "Introduction to AI and machine learning algorithms",
                logo: "🤖",
                notes: "ML Fundamentals:\n• Supervised vs Unsupervised learning\n• Training and testing data\n• Feature engineering\n• Model evaluation metrics\n\nAlgorithms:\n• Linear and Logistic Regression\n• Decision Trees and Random Forest\n• K-Means Clustering\n• Neural Networks basics\n\nPython Libraries:\n• NumPy for numerical computing\n• Pandas for data manipulation\n• Scikit-learn for ML algorithms\n• Matplotlib for visualization",
                quiz: [
                    { question: "What is supervised learning?", options: ["Learning without labels", "Learning with input-output pairs", "Reinforcement learning", "Unsupervised clustering"], correct: 1 },
                    { question: "Which algorithm is used for classification?", options: ["K-Means", "Linear Regression", "Logistic Regression", "PCA"], correct: 2 },
                    { question: "What is overfitting?", options: ["Model performs well on training data but poorly on test data", "Model performs poorly on all data", "Model is too simple", "Data is insufficient"], correct: 0 },
                    { question: "Which library is commonly used for machine learning in Python?", options: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib"], correct: 2 },
                    { question: "What is a feature in machine learning?", options: ["Output variable", "Input variable", "Algorithm type", "Model parameter"], correct: 1 }
                ]
            },
            {
                id: 8,
                title: "Cybersecurity Basics",
                description: "Essential cybersecurity concepts and best practices",
                logo: "🔒",
                notes: "Security Fundamentals:\n• CIA Triad: Confidentiality, Integrity, Availability\n• Authentication vs Authorization\n• Encryption and Hashing\n• Network security basics\n\nCommon Threats:\n• Malware types: viruses, trojans, ransomware\n• Social engineering attacks\n• SQL injection and XSS\n• Password attacks\n\nBest Practices:\n• Strong password policies\n• Multi-factor authentication\n• Regular software updates\n• Backup and recovery strategies\n• Security awareness training",
                quiz: [
                    { question: "What does the CIA triad stand for?", options: ["Central Intelligence Agency", "Confidentiality, Integrity, Availability", "Computer Information Access", "Cyber Intelligence Analysis"], correct: 1 },
                    { question: "What is two-factor authentication?", options: ["Using two passwords", "Two security questions", "Two different authentication methods", "Two user accounts"], correct: 2 },
                    { question: "What is phishing?", options: ["Network scanning", "Social engineering attack via email", "Password cracking", "Malware installation"], correct: 1 },
                    { question: "What is the purpose of encryption?", options: ["Speed up data transfer", "Compress data", "Protect data confidentiality", "Backup data"], correct: 2 },
                    { question: "What is a firewall?", options: ["Antivirus software", "Network security barrier", "Password manager", "Backup system"], correct: 1 }
                ]
            }
        ]
    };
    
    if (!fs.existsSync('./data')) {
        fs.mkdirSync('./data');
    }
    if (!fs.existsSync('./data/users.json')) {
        fs.writeFileSync('./data/users.json', JSON.stringify(users, null, 2));
    }
    if (!fs.existsSync('./data/courses.json')) {
        fs.writeFileSync('./data/courses.json', JSON.stringify(courses, null, 2));
    }
};

// Helper functions
const readUsers = () => JSON.parse(fs.readFileSync('./data/users.json', 'utf8'));
const writeUsers = (data) => fs.writeFileSync('./data/users.json', JSON.stringify(data, null, 2));
const readCourses = () => JSON.parse(fs.readFileSync('./data/courses.json', 'utf8'));

const hashPassword = (password) => crypto.createHash('sha256').update(password).digest('hex');

// Routes
app.post('/api/signup', (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        
        const users = readUsers();
        
        if (users.users.find(u => u.email === email)) {
            return res.status(400).json({ error: 'Email already exists' });
        }
        
        const newUser = {
            id: Date.now(),
            username,
            email,
            password: hashPassword(password),
            resetToken: null
        };
        
        users.users.push(newUser);
        writeUsers(users);
        console.log('User created:', email);
        res.json({ message: 'User created successfully' });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const users = readUsers();
    const user = users.users.find(u => u.email === email && u.password === hashPassword(password));
    
    if (user) {
        res.json({ message: 'Login successful', user: { id: user.id, username: user.username, email: user.email } });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

app.post('/api/forgot-password', (req, res) => {
    const { email } = req.body;
    const users = readUsers();
    const user = users.users.find(u => u.email === email);
    
    if (user) {
        const resetToken = crypto.randomBytes(32).toString('hex');
        user.resetToken = resetToken;
        writeUsers(users);
        res.json({ message: 'Reset token generated', resetToken });
    } else {
        res.status(404).json({ error: 'Email not found' });
    }
});

app.post('/api/reset-password', (req, res) => {
    const { email, token, newPassword } = req.body;
    const users = readUsers();
    const user = users.users.find(u => u.email === email && u.resetToken === token);
    
    if (user) {
        user.password = hashPassword(newPassword);
        user.resetToken = null;
        writeUsers(users);
        res.json({ message: 'Password reset successful' });
    } else {
        res.status(400).json({ error: 'Invalid reset token' });
    }
});

app.get('/api/courses', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: 'Authentication required' });
    }
    const courses = readCourses();
    res.json(courses.courses);
});

app.get('/api/courses/:id', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: 'Authentication required' });
    }
    const courses = readCourses();
    const course = courses.courses.find(c => c.id === parseInt(req.params.id));
    if (course) {
        res.json(course);
    } else {
        res.status(404).json({ error: 'Course not found' });
    }
});

app.post('/api/quiz/:id/submit', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: 'Authentication required' });
    }
    const { answers } = req.body;
    const courses = readCourses();
    const course = courses.courses.find(c => c.id === parseInt(req.params.id));
    
    if (!course) {
        return res.status(404).json({ error: 'Course not found' });
    }
    
    let score = 0;
    const results = course.quiz.map((q, index) => {
        const correct = answers[index] === q.correct;
        if (correct) score++;
        return { question: q.question, correct, userAnswer: answers[index], correctAnswer: q.correct };
    });
    
    res.json({ score, total: course.quiz.length, percentage: Math.round((score / course.quiz.length) * 100), results });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

initializeData();
app.listen(PORT, () => {
    console.log(`cleverStudy server running on http://localhost:${PORT}`);
});