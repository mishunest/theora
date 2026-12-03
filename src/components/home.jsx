// Static files
import logo from "../assets/logo.svg";

// CSS files
import "./styles/home.css";

// Modules
import { useLocation } from "wouter-preact";
import { Plus } from "lucide-preact";

// Custom Imports
import { appVersion } from "../store/notes.store.js";

const Home = () => {
  const [_, navigate] = useLocation();

  return (
    <div className="home">
      <img className="logo" src={logo} alt="App Icon" />
      <h1>Welcome to VNotes</h1>
      <h3>You Notes Stays Yours.</h3>
      <p>A personal space for your thoughts, ideas, and everything worth remembering.</p>
      <button className="btn-primary" onClick={() => navigate("/editor")}>
        <Plus size={15} />
        <span>Create New Note</span>
      </button>{" "}
      {/* noPageFound.css */}
      <p>{appVersion}</p>
    </div>
  );
};

export default Home;
