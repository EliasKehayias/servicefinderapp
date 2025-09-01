import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import PasswordReset from "./pages/PasswordReset";
import RecoveryEmailSent from "./pages/RecoveryEmailSent";
import PasswordResetForm from "./pages/PasswordResetForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/password-reset" element={<PasswordReset />} />
        <Route path="/recovery-email-sent" element={<RecoveryEmailSent />} />
        <Route path="/reset-password-form" element={<PasswordResetForm />} />
      </Routes>
    </Router>
  );
}

export default App;
