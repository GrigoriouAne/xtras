import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateShiftPage.css";

function CreateShiftPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [city, setCity] = useState("");
  const [pay, setPay] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title || !date || !time || !city || !pay) {
      alert("Συμπλήρωσε όλα τα βασικά στοιχεία του shift.");
      return;
    }

    const newShift = {
      id: Date.now(),
      title,
      date,
      time,
      city,
      pay,
      description,
    };

    const existingShifts = JSON.parse(
      localStorage.getItem("businessShifts") || "[]"
    );

    localStorage.setItem(
      "businessShifts",
      JSON.stringify([...existingShifts, newShift])
    );

    alert("Το shift δημιουργήθηκε!");
    navigate("/business/dashboard");
  }

  return (
    <div className="createShiftPage">
      <div className="createShiftContainer">
        <span className="createShiftLabel">Xtras Business</span>

        <h1>Δημιουργία νέου shift</h1>

        <p>Συμπληρώστε τα στοιχεία για να βρείτε διαθέσιμο προσωπικό.</p>

        <form onSubmit={handleSubmit} className="createShiftForm">
          <input
            type="text"
            placeholder="Θέση εργασίας π.χ. Service"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <input
            type="text"
            placeholder="Περιοχή / Πόλη"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <input
            type="text"
            placeholder="Αμοιβή π.χ. 60€"
            value={pay}
            onChange={(e) => setPay(e.target.value)}
          />

          <textarea
            placeholder="Περιγραφή / απαιτήσεις"
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit">Δημιουργία shift</button>
        </form>
      </div>
    </div>
  );
}

export default CreateShiftPage;