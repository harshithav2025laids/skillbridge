import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerschema } from "../components/registerschema";
import API from "../components/api";

function Register() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(registerschema)
    });

    const onsubmit = async (data) => {
        try {
            const response = await API.post(
                "/api/user/register",
                data
            );

            if (response.data.success === true) {
                alert("Registration successful");
                navigate("/");
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log(error);
            alert("Registration failed");
        }
    };

    return (
        <div>
            <h1>SkillBridge</h1>
            <h2>Student Registration</h2>

            <form onSubmit={handleSubmit(onsubmit)}>

                <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("name")}
                />
                <p>{errors.name?.message}</p>

                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                />
                <p>{errors.email?.message}</p>

                <input
                    type="password"
                    placeholder="Enter your password"
                    {...register("password")}
                />
                <p>{errors.password?.message}</p>

                <input
                    type="number"
                    placeholder="Enter your age"
                    {...register("age", {
                        valueAsNumber: true
                    })}
                />
                <p>{errors.age?.message}</p>

                <button type="submit">
                    Register
                </button>

            </form>
        </div>
    );
}

export default Register;
