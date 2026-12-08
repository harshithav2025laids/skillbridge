
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SkillAssessment from "./pages/SkillAssessment";
import MySkills from "./pages/MySkills";
import CareerRoadmap from "./pages/CareerRoadmap";
import LearningProgress from "./pages/LearningProgress";

function App() {
    return (
        <Routes>

            <Route path="/" element={<Navigate to="/login" />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/skill-assessment" element={<SkillAssessment />} />

            <Route path="/my-skills" element={<MySkills />} />

            <Route path="/career-roadmap" element={<CareerRoadmap />} />

            <Route path="/learning-progress" element={<LearningProgress />} />

        </Routes>
    );
}

export default App;
