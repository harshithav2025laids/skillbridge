
import { useState } from "react";

function CareerRoadmap() {

    const [career, setCareer] = useState("");

    const roadmaps = {
        "Frontend Developer": [
            "Learn HTML",
            "Learn CSS",
            "Learn JavaScript",
            "Learn React",
            "Build Frontend Projects"
        ],

        "Backend Developer": [
            "Learn JavaScript",
            "Learn Node.js",
            "Learn Express.js",
            "Learn MongoDB",
            "Build Backend Projects"
        ],

        "Full Stack Developer": [
            "Learn HTML and CSS",
            "Learn JavaScript",
            "Learn React",
            "Learn Node.js and Express.js",
            "Learn MongoDB",
            "Build Full Stack Projects"
        ]
    };

    return (
        <div>

            <h1>Career Roadmap</h1>

            <p>Select your career goal:</p>

            <select
                value={career}
                onChange={(e) => setCareer(e.target.value)}
            >
                <option value="">Select Career</option>
                <option value="Frontend Developer">
                    Frontend Developer
                </option>
                <option value="Backend Developer">
                    Backend Developer
                </option>
                <option value="Full Stack Developer">
                    Full Stack Developer
                </option>
            </select>

            {career && (

                <div>

                    <h2>{career} Roadmap</h2>

                    <ol>
                        {roadmaps[career].map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>

                </div>

            )}

        </div>
    );
}

export default CareerRoadmap;
