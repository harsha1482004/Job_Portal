import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home"
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";
import JobDetails from "./pages/JobDetails";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import ResumeUpload from "./pages/ResumeUpload";
import ProtectedRoute from "./components/ProtectedRoutes";
import RoleProtectedRoute from "./components/RoleProtectedRoute";
import Navbar from "./components/Navbar";
import SavedJobs from "./pages/SavedJobs";
import NotFound from "./pages/NotFound";
import ScheduleInterview from "./pages/ScheduleInterview";
import MyInterviews from "./pages/MyInterviews";
import Notifications from "./pages/Notifications";
import RoleRoute from "./components/RoleRoutes";
import StudentDashboard from "./pages/StudentDashboard";
import EditProfile from "./pages/EditProfile";
import './App.css'

function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/jobs/:id" element={<JobDetails />}/>
        <Route path="/register" element={<Register />} />
        <Route path="/upload-resume" element={<ResumeUpload />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>

              <Profile />

            </ProtectedRoute>
          }
        />
        <Route
          path="*"
          element={<NotFound />}
        />
        <Route
          path="/saved-jobs"
          element={<SavedJobs />}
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

              <RoleRoute
                allowedRole="student"
              >

                <StudentDashboard />

              </RoleRoute>

            </ProtectedRoute>

          }
        />
        <Route
          path="/recruiter-dashboard"
          element={

            <ProtectedRoute>

              <RoleRoute
                allowedRole="recruiter"
              >

                <RecruiterDashboard />

              </RoleRoute>

            </ProtectedRoute>

          }
        />
        <Route
          path="/schedule-interview"
          element={

            <ProtectedRoute>

              <RoleRoute
                allowedRole="recruiter"
              >

                <ScheduleInterview />

              </RoleRoute>

            </ProtectedRoute>

          }
        />
        <Route
          path="/my-interviews"
          element={
            <ProtectedRoute>
              <RoleRoute
                allowedRole="student"
              >
                <MyInterviews />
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
      </Routes>
      </>
  );
}

export default App;

