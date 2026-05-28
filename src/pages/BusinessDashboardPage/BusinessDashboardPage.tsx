import { Link } from "react-router-dom";
import "./BusinessDashboardPage.css";

type Shift = {
  id: number;
  title: string;
  date: string;
  time: string;
  city: string;
  pay: string;
  description: string;
};

type Application = {
  id: number;
  shiftId: number;
  workerName: string;
  status: string;
};

function BusinessDashboardPage() {
  const shifts: Shift[] = JSON.parse(
    localStorage.getItem("businessShifts") || "[]"
  );

  const applications: Application[] = JSON.parse(
    localStorage.getItem("shiftApplications") || "[]"
  );

  return (
    <div className="dashboardPage">
      <div className="dashboardContainer">
        <p className="dashboardLabel">Xtras Business</p>

        <h1>Καλώς ήρθατε στο dashboard</h1>

        <p>
          Από εδώ θα μπορείτε να δημιουργείτε shifts, να βλέπετε αιτήσεις
          και να επιλέγετε εργαζόμενους.
        </p>

        <Link to="/business/create-shift" className="dashboardButton">
          Δημιουργία νέου shift
        </Link>

        <div className="shiftsSection">
          <h2>Τα shifts σας</h2>

          {shifts.length === 0 ? (
            <p className="emptyText">
              Δεν έχετε δημιουργήσει κάποιο shift ακόμα.
            </p>
          ) : (
            <div className="shiftsGrid">
              {shifts.map((shift) => {
                const shiftApplications = applications.filter(
                  (app) => app.shiftId === shift.id
                );

                return (
                  <div className="shiftCard" key={shift.id}>
                    <span>Νέο shift</span>
                    <h3>{shift.title}</h3>
                    <p>{shift.date} • {shift.time}</p>
                    <p>{shift.city}</p>
                    <strong>{shift.pay}</strong>

                    {shift.description && <p>{shift.description}</p>}

                    <div className="applicationsBox">
                      <h4>Αιτήσεις ({shiftApplications.length})</h4>

                      {shiftApplications.length === 0 ? (
                        <p className="noApplications">
                          Δεν υπάρχουν αιτήσεις ακόμα.
                        </p>
                      ) : (
                        shiftApplications.map((application) => (
                          <div className="applicationItem" key={application.id}>
                            <div>
                              <strong>{application.workerName}</strong>
                              <p>{application.status}</p>
                            </div>

                            <div className="applicationActions">
                              <button>Accept</button>
                              <button>Reject</button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BusinessDashboardPage;