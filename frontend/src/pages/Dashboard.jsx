
import { useLocation, Link } from "react-router-dom";
import DashboardCard from "../components/DashboardCard";
import "./Dashboard.css";

function Dashboard() {

  const location = useLocation();
  const student = location.state?.student || location.state;

  return (
    <div className="dashboard">

      <h1>Welcome to SkillBridge!</h1>

      <h2>Hello, {student?.name}</h2>

      <p>Your Email: {student?.email}</p>

      <h3>Student Dashboard</h3>

      <div className="dashboard-cards">

        <Link to="/skill-assessment" state={{ student }} className="dashboard-link">
          <DashboardCard
            title="Skill Assessment"
            description="Check your current technical skills."
          />
        </Link>

        <Link to="/my-skills" state={{ student }} className="dashboard-link">
          <DashboardCard
            title="My Skills"
            description="View and manage your skills."
          />
        </Link>

        <Link to="/career-roadmap" state={{ student }} className="dashboard-link">
          <DashboardCard
            title="Career Roadmap"
            description="Explore your career path."
          />
        </Link>

        <Link to="/learning-progress" state={{ student }} className="dashboard-link">
          <DashboardCard
            title="Learning Progress"
            description="Track your learning progress."
          />
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;
