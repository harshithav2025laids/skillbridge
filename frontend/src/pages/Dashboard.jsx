
import { useLocation, Link } from "react-router-dom";
import DashboardCard from "../components/DashboardCard";
import "./Dashboard.css";

function Dashboard() {

  const location = useLocation();
  const student = location.state;

  return (
    <div className="dashboard">

      <h1>Welcome to SkillBridge!</h1>

      <h2>Hello, {student?.name}</h2>

      <p>Your Email: {student?.email}</p>

      <h3>Student Dashboard</h3>

      <div className="dashboard-cards">

        <Link
          to="/skill-assessment"
          state={{ student: student }}
          className="dashboard-link"
        >
          <DashboardCard
            title="Skill Assessment"
            description="Check your current technical skills."
          />
        </Link>

        <Link
          to="/my-skills"
          state={{ student: student }}
          className="dashboard-link"
        >
          <DashboardCard
            title="My Skills"
            description="View and manage your skills."
          />
        </Link>

        <DashboardCard
          title="Career Roadmap"
          description="Explore your career path."
        />

        <DashboardCard
          title="Learning Progress"
          description="Track your learning progress."
        />

      </div>

    </div>
  );
}

export default Dashboard;
