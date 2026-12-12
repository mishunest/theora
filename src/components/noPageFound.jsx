import { useLocation } from "wouter-preact";

import "./styles/noPageFound.css";

const NoPageFound = () => {
  const [location, navigate] = useLocation();

  return (
    <div className="blank-page-container">
      <div className="blank-page">
        <h2>
          <span>404: </span>
          <span>Page not found</span>
        </h2>
        <h3>
          <span>The page you're looking for doesn't exist.</span>
        </h3>
        <button className="btn-primary" onClick={() => navigate("/")}>
          Go To Home
        </button>
      </div>
    </div>
  );
};

export default NoPageFound;
