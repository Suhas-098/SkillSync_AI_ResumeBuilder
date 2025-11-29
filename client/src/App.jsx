import { Route, Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import ResumeBuilder from "./pages/ResumeBuilder";
import AIResume from "./pages/AIResume";
import Login from "./pages/Login";
import Profile from "./pages/Profile";


function App() {


  return (
    <>
      <h1 className="text-5xl font-bold text-red-500">Tailwind Working!</h1>

      <Routes>
        <Route path="/" element={<Signup />} />
        {/* <Route path="/signup" element={<Signup />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/ai-resume" element={<AIResume />} />
      </Routes>

    </>

  )
}

export default App;
