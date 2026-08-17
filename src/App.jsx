import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const analyzeLead = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        "http://localhost:5678/webhook-test/f829a917-da53-4dc1-b275-9f7932304014",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to analyze the lead.");
      }

      const data = await response.json();

      setResult(data);
    } catch  {
      setError(
        "Unable to connect to LeadFlow AI. Make sure your n8n workflow is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetDemo = () => {
    setResult(null);
    setError("");
    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-mark">L</span>
          LeadFlow <span>AI</span>
        </div>

        <div className="nav-badge">LIVE DEMO</div>
      </nav>

      <main className="container">
        {!result && !loading && (
          <>
            <section className="hero">
              <div className="eyebrow">AI-POWERED LEAD QUALIFICATION</div>

              <h1>
                Turn every enquiry into an
                <span> actionable lead.</span>
              </h1>

              <p>
                See how LeadFlow AI automatically understands, qualifies,
                prioritizes, and responds to customer enquiries.
              </p>
            </section>

            <section className="demo-card">
              <div className="card-header">
                <div>
                  <h2>Try the Live Demo</h2>
                  <p>Enter a sample customer enquiry below.</p>
                </div>

                <div className="status">
                  <span></span>
                  System Ready
                </div>
              </div>

              <form onSubmit={analyzeLead}>
                <div className="form-grid">
                  <div className="field">
                    <label>Name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      required
                    />
                  </div>

                  <div className="field">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Phone</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    required
                  />
                </div>

                <div className="field">
                  <label>Customer Enquiry</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="I'm interested in your digital marketing services. Can you send me the pricing?"
                    rows="5"
                    required
                  />
                </div>

                {error && <div className="error">{error}</div>}

                <button className="analyze-button" type="submit">
                  Analyze My Lead
                  <span>→</span>
                </button>
              </form>

              <div className="privacy">
                Demo environment · No real customer data required
              </div>
            </section>
          </>
        )}

        {loading && (
          <section className="loading-card">
            <div className="loader"></div>

            <div className="eyebrow">LEADFLOW AI</div>

            <h2>Analyzing enquiry...</h2>

            <p>
              Understanding customer intent, determining lead priority, and
              preparing the recommended action.
            </p>

            <div className="processing">
              <div>✓ Receiving enquiry</div>
              <div>✓ Analyzing customer intent</div>
              <div className="active">● Generating qualification</div>
            </div>
          </section>
        )}

        {result && !loading && (
          <section className="results">
            <div className="result-header">
              <div>
                <div className="eyebrow">ANALYSIS COMPLETE</div>
                <h2>Lead Analysis</h2>
              </div>

              <div className="success-badge">✓ Completed</div>
            </div>

            <div className="metrics">
              <div className="metric">
                <span>Lead Status</span>
                <strong>{result.lead_status}</strong>
              </div>

              <div className="metric">
                <span>Priority</span>
                <strong>{result.priority}</strong>
              </div>
            </div>

            <div className="result-section">
              <span>Customer Intent</span>
              <p>{result.customer_intent}</p>
            </div>

            <div className="result-section">
              <span>AI Summary</span>
              <p>{result.ai_summary}</p>
            </div>

            <div className="result-section action">
              <span>Recommended Action</span>
              <p>{result.recommended_action}</p>
            </div>

            <div className="reply-box">
              <span>Suggested Customer Reply</span>
              <p>"{result.customer_reply}"</p>
            </div>

            <div className="result-actions">
              <button onClick={resetDemo} className="secondary-button">
                ← Analyze Another Lead
              </button>

              <button className="primary-button">
                Book a Demo →
              </button>
            </div>
          </section>
        )}
      </main>

      <footer>
        <strong>LeadFlow AI</strong>
        <span>Automate your lead qualification workflow.</span>
      </footer>
    </div>
  );
}

export default App;