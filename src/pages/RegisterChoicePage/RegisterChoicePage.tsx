import "./RegisterChoicePage.css";
import { Link } from "react-router-dom";

function RegisterChoicePage() {
  return (
    <div className="registerChoicePage">
      <div className="registerContainer">
        <h1>Επιλέξτε τύπο λογαριασμού</h1>

        <p className="registerSubtitle">
          Δημιουργήστε λογαριασμό ως επιχείρηση ή ως εργαζόμενος.
        </p>

        <div className="choiceGrid">
          <div className="choiceCard">
            <span className="choiceTag">Business</span>

            <h2>Επιχείρηση</h2>

            <p>
              Βρείτε προσωπικό για προσωρινά shifts,
              αξιολογήστε εργαζόμενους και διαχειριστείτε
              αιτήσεις εύκολα.
            </p>

            <Link to="/register/business" className="choiceButton">
                Συνέχεια ως επιχείρηση
            </Link>
          </div>

          <div className="choiceCard">
            <span className="choiceTag">Worker</span>

            <h2>Εργαζόμενος</h2>

            <p>
              Δημιουργήστε verified προφίλ,
              δηλώστε διαθεσιμότητα και βρείτε
              shifts στην περιοχή σας.
            </p>

            <Link to="/register/worker" className="choiceButton">
                Συνέχεια ως εργαζόμενος
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterChoicePage;