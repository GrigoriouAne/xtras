import { useState } from "react";
import "./BusinessRegisterPage.css";
import { useNavigate } from "react-router-dom";

function BusinessRegisterPage() {
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!businessName || !businessType || !location || !email || !phone) {
        alert("Συμπλήρωσε όλα τα στοιχεία της επιχείρησης πριν συνεχίσεις.");
    return;
    }

    const businessData = {
      businessName,
      businessType,
      location,
      email,
      phone,
    };

    console.log("Business register data:", businessData);
    alert("Η εγγραφή επιχείρησης καταχωρήθηκε προσωρινά!");
    navigate("/business/dashboard");
  }

  return (
    <div className="registerFormPage">
      <div className="formContainer">
        <p className="formLabel">Xtras Business</p>

        <h1>Εγγραφή επιχείρησης</h1>

        <p className="formSubtitle">
          Συμπληρώστε τα βασικά στοιχεία της επιχείρησής σας.
        </p>

        <form className="registerForm" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Όνομα επιχείρησης"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Τύπος επιχείρησης π.χ. cafe, restaurant, beach bar"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
          />

          <input
            type="text"
            placeholder="Πόλη / Περιοχή"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email επιχείρησης"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="tel"
            placeholder="Τηλέφωνο επικοινωνίας"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button type="submit">Δημιουργία λογαριασμού</button>
        </form>
      </div>
    </div>
  );
}

export default BusinessRegisterPage;