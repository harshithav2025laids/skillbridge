
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";

function MySkills() {

  const location = useLocation();
  const student = location.state?.student;

  console.log("Student Details:", student);

  const [skills, setSkills] = useState([]);

  useEffect(() => {

    async function getSkills() {

      try {

        const response = await API.get(
          `/api/skills/my-skills/${student.id}`
        );

        console.log("Skills Response:", response.data);

        if (response.data.success) {
          setSkills(response.data.skills);
        }

      } catch (error) {

        console.log("Error fetching skills:", error);

      }

    }

    if (student?.id) {
      getSkills();
    }

  }, [student]);

  return (
    <div>

      <h1>My Skills</h1>

      {skills.length === 0 ? (

        <p>No skills added yet.</p>

      ) : (

        skills.map((item) => (

          <div key={item._id}>

            <h2>{item.skill}</h2>

            <p>Level: {item.level}</p>

          </div>

        ))

      )}

    </div>
  );
}

export default MySkills;
