
import { useLocation } from "react-router-dom";

function Dashboard() {

  const location = useLocation();

  const student = location.state;

  return (
    <div>

      <h1>Welcome to SkillBridge!</h1>

      <h2>
        Hello, {student?.username}
      </h2>

      <p>
        Your career journey starts here..
      </p>

      <h3>Student Dashboard</h3>

    </div>
  );
}

export default Dashboard;
