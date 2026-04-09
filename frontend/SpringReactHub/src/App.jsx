import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/hello")
      .then((res) => res.text())
      .then((data) => {
        setMessage(data);
        setLoading(false);
      })
      .catch(() => {
        setMessage("Backend not connected ❌");
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <div className="card">
        <h1>🚀 Full Stack Deployment</h1>
        <p className="subtitle">Spring Boot + React Integration</p>

        {loading ? (
          <div className="loader"></div>
        ) : (
          <p className="response">{message}</p>
        )}

        <button className="btn" onClick={() => window.location.reload()}>
          Refresh 🔄
        </button>
      </div>
    </div>
  );
}

export default App;