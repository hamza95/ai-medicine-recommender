import React, { useState } from "react";
import axios from "axios";
import "./App.css";

// Define response shape from backend
interface QueryResponse {
  answer: string;
}

function App() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse(""); // clear previous response

    try {
      const res = await axios.post<QueryResponse>("http://localhost:8000/query", {
        question: query,
      });
      setResponse(res.data.answer);
    } catch (err) {
      console.error("Error:", err);
      setResponse("⚠️ Failed to get response. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleBuyClick = () => {
    // You can replace this with actual e-commerce integration
    alert("Redirecting to purchase page...");
  };

  return (
    <div className="app">
      <h1>🩺 AI Symptom Checker</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Describe your symptoms..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Thinking..." : "Ask"}
        </button>
      </form>

      {response && (
        <div className="response-container">
          <div className="response-box">
            <h3>🤖 Suggested Remedy:</h3>
            <p>{response}</p>
            <p className="disclaimer">
              ⚠️ This is not a diagnosis. Always consult a healthcare professional.
            </p>
          </div>
          
          <div className="product-section">
            <div className="product-image">
              <img 
                src="/ib.png" 
                alt="Recommended Medicine"
                onError={(e) => {
                  e.currentTarget.src = "https://via.placeholder.com/300x300/3498db/ffffff?text=Medicine+Image";
                }}
              />
            </div>
            <button className="buy-button" onClick={handleBuyClick}>
              💊 Buy Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
