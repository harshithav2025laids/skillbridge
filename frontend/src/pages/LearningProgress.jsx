
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";

function LearningProgress() {
    const location = useLocation();
    const student = location.state?.student;

    const [completed, setCompleted] = useState([]);
    const [loading, setLoading] = useState(true);

    const topics = [
        "HTML Basics",
        "CSS Basics",
        "JavaScript",
        "React",
        "Node.js",
        "MongoDB"
    ];

    useEffect(() => {
        async function getProgress() {
            try {
                if (!student?.id) {
                    return;
                }

                const response = await API.get(
                    `/api/learning-progress/${student.id}`
                );

                if (response.data.success) {
                    setCompleted(response.data.completedTopics);
                }
            } catch (error) {
                console.log("Error fetching progress:", error);
            } finally {
                setLoading(false);
            }
        }

        getProgress();
    }, [student?.id]);

    async function handleComplete(topic) {
        if (!student?.id) {
            alert("Student details not found. Please login again.");
            return;
        }

        let updatedTopics;

        if (completed.includes(topic)) {
            updatedTopics = completed.filter(
                (item) => item !== topic
            );
        } else {
            updatedTopics = [...completed, topic];
        }

        try {
            const response = await API.post(
                "/api/learning-progress/save",
                {
                    studentId: student.id,
                    completedTopics: updatedTopics
                }
            );

            if (response.data.success) {
                setCompleted(updatedTopics);
                console.log("Progress saved successfully");
            }
        } catch (error) {
            console.log("Error saving progress:", error);
            alert("Unable to save progress");
        }
    }

    const progress = Math.round(
        (completed.length / topics.length) * 100
    );

    if (loading) {
        return <h2>Loading Progress...</h2>;
    }

    return (
        <div>
            <h1>Learning Progress</h1>

            <h2>Your Progress: {progress}%</h2>

            <progress value={progress} max="100"></progress>

            <h3>Learning Topics</h3>

            {topics.map((topic) => (
                <div key={topic}>
                    <input
                        type="checkbox"
                        checked={completed.includes(topic)}
                        onChange={() => handleComplete(topic)}
                    />

                    <label>{topic}</label>
                </div>
            ))}

            <h3>
                Completed: {completed.length} / {topics.length}
            </h3>
        </div>
    );
}

export default LearningProgress;
