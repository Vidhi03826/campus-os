
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import AppShell from "./components/layout/AppShell";

// Authentication pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// Student pages
import StudentDashboard from "./pages/student/StudentDashboard";
import Jobs from "./pages/student/Jobs";
import JobDetails from "./pages/student/JobDetails";
import SavedJobs from "./pages/student/SavedJobs";
import Applications from "./pages/student/Applications";
import ApplicationDetails from "./pages/student/ApplicationDetails";
import Profile from "./pages/student/Profile";
import Resume from "./pages/student/Resume";
import StudentNotifications from "./pages/student/StudentNotifications";
import StudentProfileSetup from "./pages/student/StudentProfileSetup";

// Recruiter pages
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import RecruiterJobs from "./pages/recruiter/RecruiterJobs";
import RecruiterJobForm from "./pages/recruiter/RecruiterJobForm";
import RecruiterApplicants from "./pages/recruiter/RecruiterApplicants";
import RecruiterNotifications from "./pages/recruiter/RecruiterNotifications";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";

function HomeRedirect() {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Loading CampusOS...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const dashboardRoutes = {
        STUDENT: "/student/dashboard",
        RECRUITER: "/recruiter/dashboard",
        ADMIN: "/admin/dashboard",
    };

    return (
        <Navigate
            to={dashboardRoutes[user.role] || "/login"}
            replace
        />
    );
}

function App() {
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Student routes */}
            <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
                <Route element={<AppShell />}>
                    <Route path="/student/dashboard" element={<StudentDashboard />} />
                    <Route path="/student/jobs" element={<Jobs />} />
                    <Route path="/student/jobs/:id" element={<JobDetails />} />
                    <Route path="/student/saved-jobs" element={<SavedJobs />} />
                    <Route path="/student/applications" element={<Applications />} />
                    <Route path="/student/applications/:id" element={<ApplicationDetails />} />
                    <Route path="/student/profile" element={<Profile />} />
                    <Route path="/student/resume" element={<Resume />} />
                    <Route path="/student/profile/setup" element={<StudentProfileSetup />} />
                    <Route path="/student/notifications" element={<StudentNotifications />} />
                </Route>
            </Route>

            {/* Recruiter routes */}
            {/* Recruiter routes */}
            <Route element={<ProtectedRoute allowedRoles={["RECRUITER"]} />}>
                <Route element={<AppShell />}>
                    <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
                    <Route path="/recruiter/jobs" element={<RecruiterJobs />} />
                    <Route path="/recruiter/jobs/new" element={<RecruiterJobForm />} />
                    <Route path="/recruiter/jobs/:id/edit" element={<RecruiterJobForm />} />
                    <Route
                        path="/recruiter/jobs/:jobId/applicants"
                        element={<RecruiterApplicants />}
                    />
                    <Route path="/recruiter/notifications" element={<RecruiterNotifications />} />
                </Route>
            </Route>

            {/* Admin routes */}
            <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                <Route path="/admin/*" element={<AdminDashboard />} />
            </Route>

            {/* Default redirects */}
            <Route path="/" element={<HomeRedirect />} />
            <Route path="*" element={<HomeRedirect />} />
        </Routes>
    );
}

export default App;
