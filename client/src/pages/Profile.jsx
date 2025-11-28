import { useState, useEffect } from "react";
import axios from "axios";


export default function Profile() {
    const [profile, setProfile] = useState(null);

    const token = localStorage.getItem("token");

    useEffect(() => {
        axios.get("http://localhost:5000/api/profile", {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => setProfile(res.data));
    }, []);

    const updateProfile = async () => {
        const res = await axios.put("http://localhost:5000/api/profile", profile, { headers: { Authorization: `Bearer ${token}` } });
        alert("Profile updated successfully");
        setProfile(res.data.user);
    };

    const uploadAvatar = async (e) => {
        const formData = new FormData();
        formData.append("avatar", e.target.files[0]);

        const res = await axios.post(
            "http://localhost:5000/api/profile/avatar",
            formData,
            { headers: { Authorization: `Bearer ${token}` } }
        );

        alert("Avatar updated!");
        setProfile({ ...profile, avatar: res.data.avatar });
    };

    if (!profile) return <p>Loading...</p>;

    return (
        <div className="p-10 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-5">Profile</h1>

            <div className="flex flex-col gap-3">
                <input type="file" onChange={uploadAvatar} className="mt-3" />

                <input
                    className="border p-2"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />

                <textarea
                    className="border p-2"
                    placeholder="Headline"
                    value={profile.headline}
                    onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                />

                <textarea
                    className="border p-2"
                    placeholder="About"
                    value={profile.about}
                    onChange={(e) => setProfile({ ...profile, about: e.target.value })}
                />

                <button
                    className="bg-blue-500 text-white p-2"
                    onClick={updateProfile}
                >
                    Save Profile
                </button>
            </div>
        </div>
    );

}
