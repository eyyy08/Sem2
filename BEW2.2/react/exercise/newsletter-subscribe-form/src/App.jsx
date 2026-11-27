import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subscribe, setsubscribe] = useState(false);
  const [submitEmail, setsubmitEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) return;

    setsubmitEmail(email);
    setsubscribe(true);
    setName("");
    setEmail("");
  };

  const handleReset = (e) => {
    e.preventDefault();
    setsubscribe(false);
    setsubmitEmail("");
  };

  const inputStyle = {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 18px",
    fontSize: "20px",
    border: "1px solid",
    borderRadius: "8px",
    marginBottom: "24px",
  };

  return (
    <div style={{ padding: "24px" }}>
      {subscribe ? (
        <div
          style={{
            background: "lightgreen",
            color: "green",
            border: "1px solid lightgreen",
            borderRadius: "8px",
            padding: "28px 24px",
            fontSize: "22px",
          }}
        >
          Please check your email ({submitEmail}) for confirmation{" "}
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{
            border: "1px solid white",
            borderRadius: "8px",
            padding: "24px",
          }}
        >
          <h1 style={{ marginTop: 0, fontWeight: 500 }}>Newsletter Subscription</h1>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              background: "blue",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "14px 20px",
              fontSize: "22px",
              cursor: "pointer",
            }}
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}

export default App;