import { useState } from "react";
import "./WorkerRegisterPage.css";
import { useNavigate } from "react-router-dom";

function WorkerRegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [experience, setExperience] = useState("");
  const navigate = useNavigate();

  const [healthCertificate, setHealthCertificate] = useState<File | null>(null);
  const [profileImage, setProfileImage] = useState<File | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fullName || !email || !phone || !location || !specialty) {
        alert("Συμπλήρωσε όλα τα βασικά στοιχεία πριν συνεχίσεις.");
        return;
    }
    const workerData = {
      fullName,
      email,
      phone,
      location,
      specialty,
      experience,
      healthCertificateName: healthCertificate?.name,
      profileImageName: profileImage?.name,
    };

    console.log("Worker register data:", workerData);
    alert("Το προφίλ εργαζομένου καταχωρήθηκε προσωρινά!");
    navigate("/worker/dashboard");
  }

  return (
    <div className="registerFormPage">
      <div className="formContainer">
        <p className="formLabel">Xtras Worker</p>

        <h1>Εγγραφή εργαζομένου</h1>

        <p className="formSubtitle">
          Δημιουργήστε verified προφίλ για να βρίσκετε shifts.
        </p>

        <form className="registerForm" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ονοματεπώνυμο"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="tel"
            placeholder="Τηλέφωνο"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Περιοχή / Πόλη"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <input
            type="text"
            placeholder="Ειδικότητα π.χ. service, barista, bartender"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
          />

          <textarea
            placeholder="Περιγράψτε σύντομα την εμπειρία σας"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          />

          <div className="uploadBox">
            <label>Πιστοποιητικό υγείας</label>
            <input
              type="file"
              onChange={(e) =>
                setHealthCertificate(e.target.files?.[0] || null)
              }
            />
          </div>

          <div className="uploadBox">
            <label>Φωτογραφία προφίλ</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setProfileImage(e.target.files?.[0] || null)
              }
            />
          </div>

          <button type="submit">Δημιουργία προφίλ</button>
        </form>
      </div>
    </div>
  );
}

export default WorkerRegisterPage;