import Navbar from "../../components/Navbar";
import "./HomePage.css";

function HomePage() {
  return (
    <div>
      <Navbar />

      <main className="heroSection">
        <div className="heroContent">
            <p className="heroBadge">Για επιχειρήσεις εστίασης στην Κρήτη</p>

            <h1>Βρείτε προσωπικό εστίασης τη στιγμή που το χρειάζεστε.</h1>

            <p className="heroText">
            Το Xtras συνδέει επιχειρήσεις με διαθέσιμους εργαζόμενους για
            προσωρινά shifts, με verified προφίλ, αξιολογήσεις και άμεση
            αποστολή απαραίτητων εγγράφων μετά το matching.
            </p>

            <div className="heroButtons">
            <button className="primaryBtn">Είμαι επιχείρηση</button>
            <button className="secondaryBtn">Είμαι εργαζόμενος</button>
            </div>
        </div>

        <div className="heroCard">
            <p className="cardLabel">Νέο shift</p>
            <h3>Service προσωπικό</h3>
            <p>Παρασκευή • 18:00 - 02:00</p>
            <p>Ηράκλειο, Κρήτη</p>

            <div className="workerPreview">
            <span>12 διαθέσιμοι εργαζόμενοι</span>
            <strong>Verified profiles</strong>
            </div>

            <button className="cardBtn">Δείτε αιτήσεις</button>
        </div>
      </main>

      <section className="stepsSection">
        <h2>Πώς λειτουργεί</h2>

        <div className="stepsGrid">
            <div className="stepCard">
            <span>01</span>
            <h3>Η επιχείρηση ανεβάζει shift</h3>
            <p>
                Δημιουργήστε αγγελία για προσωρινό προσωπικό με ώρες,
                τοποθεσία και απαιτήσεις.
            </p>
            </div>

            <div className="stepCard">
            <span>02</span>
            <h3>Οι εργαζόμενοι δηλώνουν ενδιαφέρον</h3>
            <p>
                Δείτε verified προφίλ, αξιολογήσεις και εμπειρία πριν
                επιλέξετε προσωπικό.
            </p>
            </div>

            <div className="stepCard">
            <span>03</span>
            <h3>Αυτόματη αποστολή εγγράφων</h3>
            <p>
                Μετά το matching αποστέλλονται αυτόματα τα απαραίτητα
                έγγραφα στην επιχείρηση.
            </p>
            </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;