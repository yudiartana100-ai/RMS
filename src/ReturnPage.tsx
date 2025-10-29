import { useState, useEffect } from "react";

function ReturnPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderNumber: "",
    reason: "",
    photo: null,
  });

  const [submissions, setSubmissions] = useState([]);

  const [image, setImage] = useState(null);

  useEffect(() => {

    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Open+Sans:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.orderNumber || !formData.reason) {
      alert("Please fill out all required fields.");
      return;
    }

    const newSubmission = {
      ...formData,
      date: new Date().toLocaleDateString(),
      id: submissions.length + 1,
    };

    setSubmissions([newSubmission, ...submissions]);
    setFormData({
      name: "",
      email: "",
      orderNumber: "",
      reason: "",
      photo: null,
    });
    alert("Your return request has been submitted successfully.");
  };

  return (
    <div
      style={{
        fontFamily: "'Open Sans', sans-serif",
        color: "#1a1a1a",
        backgroundColor: "#ffffff",
      }}>

      <section
        style={{
          backgroundColor: "#002b45",
          color: "white",
          textAlign: "center",
          padding: "80px 20px",
          backgroundImage:
            "linear-gradient(to right, rgba(0,43,69,0.95), rgba(0,43,69,0.95)), url('https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>

        <h1
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "2.8rem",
            marginBottom: "10px",
            fontWeight: 700,
            letterSpacing: "1px",
          }}
        >
          Product Return & Replacement
        </h1>
        <p
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            opacity: "0.9",
            lineHeight: "1.6",
            fontSize: "1rem",
          }}
        >
          We are committed to ensuring the quality of our products.  
          If your purchase arrives damaged or defective, please fill out the form below and our support team will assist you.
        </p>
      </section>

  
      <section style={{ maxWidth: "800px", margin: "60px auto", padding: "0 20px" }}>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#002b45",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
          }}
        >
          Submit a Return Request
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{
            background: "#f9f9f9",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 6px 14px rgba(0,0,0,0.05)",
          }}
        >
          <label style={{ display: "block", marginBottom: "15px" }}>
            Full Name *
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "5px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "15px",
              }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "15px" }}>
            Email Address *
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "5px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "15px",
              }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "15px" }}>
            Order Number *
            <input
              type="text"
              name="orderNumber"
              value={formData.orderNumber}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "5px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "15px",
              }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "15px" }}>
            Reason for Return *
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              required
              rows="4"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "5px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "15px",
              }}
            ></textarea>
          </label>

          <label style={{ display: "block", marginBottom: "25px" }}>
            Upload Product Photo (optional)
            <input
              type="file"
              name="photo"
              accept="image/*"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                background: "#fff",
              }}
            />
          </label>

          <button
            type="submit"
            style={{
              backgroundColor: "#6F3B75",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              padding: "12px 30px",
              fontSize: "16px",
              fontWeight: 600,
              fontFamily: "'Montserrat', sans-serif",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#5A2E5E")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#6F3B75")}
          >
            Submit Return
          </button>
        </form>
      </section>
    </div>
  );
}

export default ReturnPage;
