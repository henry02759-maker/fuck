# cleverStudy - Course Notes & Quiz App

A full-featured educational platform with user authentication, course notes, and interactive quizzes.

## Features

### Authentication System
- **Sign Up**: Create new user accounts
- **Login**: Secure user authentication
- **Forgot Password**: Password reset functionality with tokens
- **Session Management**: Persistent login sessions

### Course Management
- **Course Notes**: Detailed study materials for each course
- **Interactive Quizzes**: Multiple-choice questions with instant feedback
- **Progress Tracking**: Quiz results and scoring system

### Available Courses
1. **JavaScript Fundamentals**
   - Variables, Functions, Arrays, Objects, DOM manipulation
   - 2-question quiz

2. **HTML & CSS Basics**
   - HTML structure, CSS selectors, Box model, Layouts
   - 2-question quiz

## Installation & Setup

1. **Install Dependencies**
   ```bash
   cd cleverstudyapp
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```

3. **Access the Application**
   - Open your browser and go to: `http://localhost:3000`

## Usage

1. **Getting Started**
   - Visit the homepage
   - Click "Get Started" to access the login page

2. **Create Account**
   - Click "Sign up" on the login page
   - Fill in username, email, and password
   - Submit to create your account

3. **Login**
   - Use your email and password to login
   - Access will be granted to the courses section

4. **Forgot Password**
   - Click "Forgot Password?" on login page
   - Enter your email to receive a reset token
   - Use the token to set a new password

5. **Take Courses**
   - Browse available courses
   - Click on a course to view notes
   - Take the quiz to test your knowledge
   - View detailed results with correct answers

## File Structure

```
cleverstudyapp/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── data/                  # JSON data storage
│   ├── users.json        # User accounts
│   └── courses.json      # Course content and quizzes
├── public/               # Frontend files
│   ├── index.html       # Main HTML file
│   ├── css/
│   │   └── style.css    # Styling
│   └── js/
│       └── app.js       # Frontend JavaScript
└── README.md            # This file
```

## API Endpoints

- `POST /api/signup` - Create new user account
- `POST /api/login` - User authentication
- `POST /api/forgot-password` - Request password reset
- `POST /api/reset-password` - Reset password with token
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get specific course
- `POST /api/quiz/:id/submit` - Submit quiz answers

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Data Storage**: JSON files
- **Authentication**: SHA-256 password hashing
- **Styling**: CSS Grid, Flexbox, Gradients

## Security Features

- Password hashing using SHA-256
- Reset token generation for password recovery
- Input validation and sanitization
- Session management with localStorage

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- JWT token authentication
- Course creation interface
- Progress tracking dashboard
- Mobile app version
- Real-time notifications