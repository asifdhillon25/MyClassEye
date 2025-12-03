import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserSelect from "./pages/UserSelect";
import StudentLogin from "./pages/StudentLogin";
import TeacherLogin from "./pages/TeacherLogin";
import ParentLogin from "./pages/ParentLogin";
import "./App.css"; // optional global styles

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserSelect />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/teacher-login" element={<TeacherLogin />} />
        <Route path="/parent-login" element={<ParentLogin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

