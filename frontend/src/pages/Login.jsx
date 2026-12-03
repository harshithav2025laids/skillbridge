
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await API.post("/api/user/login", formData);

      if (response.data.success) {

        alert("Login Successfully");

        console.log(response.data.student);

        navigate("/dashboard", {
          state: response.data.student
        });

      } else {
        alert(response.data.message);
      }

    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  }

  return (
    <div>

      <h1>SkillBridge</h1>

      <h2>Student Login</h2>

      <form onSubmit={handleSubmit}>

        <label>Email</label>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>Password</label>

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;
