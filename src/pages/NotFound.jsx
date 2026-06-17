// 404 Not Found Page

import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="page center">
      <div className="not-found">
        <h1>404</h1>
        <p>Oops! This page doesn't exist.</p>
        <button className="btn-primary" onClick={() => navigate("/")}>
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}
