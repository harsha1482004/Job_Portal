import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";
import JobDetails from "./pages/JobDetails";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import ResumeUpload from "./pages/ResumeUpload";
import ProtectedRoute from "./components/ProtectedRoutes";
import Navbar from "./components/Navbar";
import SavedJobs from "./pages/SavedJobs";
import NotFound from "./pages/NotFound";
import ScheduleInterview from "./pages/ScheduleInterview";
import MyInterviews from "./pages/MyInterviews";
import Notifications from "./pages/Notifications";
import RoleRoute from "./components/RoleRoutes";
import StudentDashboard from "./pages/StudentDashboard";
import EditProfile from "./pages/EditProfile";
import AdminDashboard from "./pages/AdminDashboard";
import Applicants from "./pages/Applicants";
import MyApplications from "./pages/MyApplications";
import EditJob from "./pages/EditJob";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/upload-resume"
          element={
            <ProtectedRoute>
              <ResumeUpload />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/saved-jobs"
          element={
            <ProtectedRoute>
              <SavedJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRole="student">
                <StudentDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-applications"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRole="student">
                <MyApplications />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter-dashboard"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRole="recruiter">
                <RecruiterDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-job/:id"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRole="recruiter">
                <EditJob />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs/:id/applicants"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRole="recruiter">
                <Applicants />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/schedule-interview"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRole="recruiter">
                <ScheduleInterview />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-interviews"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRole="student">
                <MyInterviews />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRole="admin">
                <AdminDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute>
              <EditProfile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
