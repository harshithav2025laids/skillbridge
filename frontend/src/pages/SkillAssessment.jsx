
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";

function SkillAssessment() {

  const location = useLocation();
  const navigate = useNavigate();

  const student = location.state?.student;

  const [skill, setSkill] = useState("");
  const [level, setLevel] = useState("");

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      const response = await API.post("/api/skills/add", {
        studentId: student.id,
        skill: skill,
        level: level
      });

      if (response.data.success) {

        alert("Skill saved successfully!");

        setSkill("");
        setLevel("");

      }

    } catch (error) {

      console.log(error);

      alert("Skill saving failed!");

    }

  }

  return (
    <div>

      <h1>Skill Assessment</h1>

      <p>Select your technical skill and knowledge level.</p>

      <form onSubmit={handleSubmit}>

        <label>Select Skill:</label>

        <br />

        <select
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          required
        >
          <option value="">Choose a Skill</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="JavaScript">JavaScript</option>
          <option value="React">React</option>
          <option value="Node.js">Node.js</option>
          <option value="MongoDB">MongoDB</option>
          <option value="Java">Java</option>
          <option value="Python">Python</option>
        </select>

        <br /><br />

        <label>Skill Level:</label>

        <br />

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          required
        >
          <option value="">Choose Level</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <br /><br />

        <button type="submit">
          Submit Assessment
        </button>

      </form>

    </div>
  );
}

export default SkillAssessment;
