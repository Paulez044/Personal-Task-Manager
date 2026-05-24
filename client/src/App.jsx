import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CoverPage from "./pages/CoverPage";
import MyTask from "./pages/MyTask";
import NewTask from "./pages/NewTask";
import EditTask from "./pages/EditTask";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";

function App() {
  // Base URL for API request from our backend
  const baseURL = "https://personal-task-manager-0fq0.onrender.com";
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Navbar />
        <Routes>
          <Route path="/" element={<CoverPage />} />
          <Route path="/tasks" element={<MyTask baseURL={baseURL} />} />
          <Route path="/new" element={<NewTask baseURL={baseURL} />} />
          <Route path="/edit/:id" element={<EditTask baseURL={baseURL} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

//https://personal-task-manager-0fq0.onrender.com
