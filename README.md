# ServiceFinder React App

A modern React application with authentication features including login, signup, and password reset functionality. Built with React, React Router, and Tailwind CSS.

## Features

- **Login Page**: User authentication with email/password
- **Signup Page**: User registration with comprehensive form
- **Password Reset**: Email-based password recovery system
- **Password Reset Form**: Secure password update with validation
- **Recovery Email Sent**: Confirmation page for password reset
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Modern UI**: Clean, professional interface with smooth transitions

## Tech Stack

- **React 18**: Modern React with hooks
- **React Router Dom**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **Vite**: Fast build tool and development server

## Project Structure

```
serviceFinder-app/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── SignUp.jsx
│   │   ├── PasswordReset.jsx
│   │   ├── PasswordResetForm.jsx
│   │   └── RecoveryEmailSent.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd serviceFinder-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

## Routes

- `/` - Redirects to login page
- `/login` - User login page
- `/signup` - User registration page
- `/password-reset` - Password reset request page
- `/recovery-email-sent` - Email confirmation page
- `/reset-password-form` - New password form page

## Pages Overview

### Login Page
- Email and password input fields
- Login button with arrow icon
- Link to password reset
- Create new account button with Beta badge
- Terms and privacy policy links

### SignUp Page
- Comprehensive registration form with:
  - First and last name
  - Email address
  - Company name (optional)
  - Country selection
  - Phone number
  - Timezone selection
- Form validation
- Back to login option

### Password Reset Page
- Email input for password reset
- Success state showing confirmation
- Contact support option
- Back to login button

### Password Reset Form
- New password input with validation
- Confirm password field
- Password matching validation
- Success confirmation
- Back to login option

### Recovery Email Sent
- Confirmation message
- Contact support link
- Back to login button

## Styling

The app uses Tailwind CSS for styling with a clean, modern design featuring:
- Consistent color scheme (blue primary, gray neutrals)
- Responsive layout
- Smooth hover transitions
- Form validation states
- Professional typography

## Customization

You can customize the app by:
- Modifying colors in `tailwind.config.js`
- Updating form fields in component files
- Adding new routes in `App.jsx`
- Integrating with backend APIs for authentication

## Future Enhancements

- Backend API integration
- Form validation library integration
- Toast notifications
- Loading states
- Error handling
- Email verification
- Social login options
- Multi-language support

## License

This project is created for demonstration purposes.
