import { useState } from "react";
import axios from "axios";

export default function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await axios.post("http://localhost:5000/api/auth/signup", form);
        alert(res.data.message);
    };

    return (
        <div className="p-10 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-5">Signup</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input name="name" placeholder="Name" onChange={handleChange} className="border p-2" />
                <input name="email" placeholder="Email" onChange={handleChange} className="border p-2" />
                <input name="password" placeholder="Password" type="password" onChange={handleChange} className="border p-2" />

                <button className="bg-blue-500 text-white p-2">Create Account</button>
            </form>
        </div>
    );
}