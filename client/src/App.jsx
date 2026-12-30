import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { AuthProvider} from "./context/AuthContext";
import Guard from "./components/Guard";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import Landing from "./pages/Landing";
import CourseList from "./pages/admin/CourseList";
import CourseEditor from "./pages/admin/CourseEditor";
import Courses from "./pages/student/Courses";
import CoursePage from "./pages/student/CoursePage";
import Timetable from "./pages/student/Timetable";
import Tasks from "./pages/student/Tasks";
import Profile from "./pages/student/Profile";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Guard><Login /></Guard>} />
          <Route path="/signup" element={<Guard><Signup /></Guard>} />
          <Route path="/courses" element={<Guard role="STUDENT"><Courses /></Guard>} />
          <Route path="/courses/:id" element={<Guard role="STUDENT"><CoursePage /></Guard>} />
          <Route path="/dashboard" element={<Navigate to="/courses" replace />} />
          <Route path="/admin" element={<Guard role="ADMIN"><CourseList /></Guard>} />
          <Route path="/admin/courses/:id" element={<Guard role="ADMIN"><CourseEditor /></Guard>} />
          <Route path="/timetable" element={<Guard role="STUDENT"><Timetable /></Guard>} />
          <Route path="*" element={<Navigate to="/" />} />
          <Route path="/" element={<Guard><Landing /></Guard>} />
          <Route path="/tasks" element={<Guard role="STUDENT"><Tasks /></Guard>} />
          <Route path="/profile" element={<Guard role="STUDENT"><Profile /></Guard>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}