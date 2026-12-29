import Login from './pages/auth/Login.jsx'
import './App.css'
import StudentDashboard from "./pages/student/StudentDashboard.jsx";

import Signup from './pages/auth/Signup.jsx'
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path ="/dashboard" element={<StudentDashboard />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
