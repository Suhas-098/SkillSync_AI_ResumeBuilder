import { useState } from "react";
import axios from "axios";

export default function Login() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await axios.post("http://localhost:5000/api/auth/login", form);
        localStorage.setItem("token", res.data.token);
        alert("Logged in successfully");
    };

    return (
        <div className="p-10 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-5">Login</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input name="email" placeholder="Email" onChange={handleChange} className="border p-2" />
                <input name="password" placeholder="Password" type="password" onChange={handleChange} className="border p-2" />

                <button className="bg-green-500 text-white p-2">Login</button>
            </form>
        </div>
    );
}