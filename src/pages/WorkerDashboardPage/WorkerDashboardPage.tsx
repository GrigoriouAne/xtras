import "./WorkerDashboardPage.css";

type Shift = {
  id: number;
  title: string;
  date: string;
  time: string;
  city: string;
  pay: string;
  description: string;
};

function WorkerDashboardPage() {
  const shifts: Shift[] = JSON.parse(
    localStorage.getItem("businessShifts") || "[]"
  );

  function handleApply(shiftId: number) {
    const existingApplications = JSON.parse(
      localStorage.getItem("shiftApplications") || "[]"
    );

    const newApplication = {
      id: Date.now(),
      shiftId,
      workerName: "Demo Worker",
      status: "pending",
    };

    localStorage.setItem(
      "shiftApplications",
      JSON.stringify([...existingApplications, newApplication])
    );

    alert("Η αίτησή σου στάλθηκε!");
  }

  return (
    <div className="workerDashboardPage">
      <div className="workerDashboardContainer">
        <p className="workerDashboardLabel">Xtras Worker</p>

        <h1>Διαθέσιμα shifts</h1>

        <p className="workerDashboardSubtitle">
          Δείτε διαθέσιμες θέσεις εργασίας και δηλώστε ενδιαφέρον.
        </p>

        {shifts.length === 0 ? (
          <p className="emptyText">Δεν υπάρχουν διαθέσιμα shifts ακόμα.</p>
        ) : (
          <div className="workerShiftsGrid">
            {shifts.map((shift) => (
              <div className="workerShiftCard" key={shift.id}>
                <span>Διαθέσιμο shift</span>
                <h3>{shift.title}</h3>
                <p>{shift.date} • {shift.time}</p>
                <p>{shift.city}</p>
                <strong>{shift.pay}</strong>

                {shift.description && <p>{shift.description}</p>}

                <button onClick={() => handleApply(shift.id)}>
                  Δήλωση ενδιαφέροντος
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default WorkerDashboardPage;