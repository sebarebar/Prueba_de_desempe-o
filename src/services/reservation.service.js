import { http } from "@/api/http";

export const getReservation = () =>
  http.get("/reservations");

export const createReservation = (data) =>{
  http.post("/reservations", data);
  const btnGestion = document.getElementById("gestion")

  document.getElementById("crear").btnCreate.addEventListener("click", (e) => {
      console.log(crear)

        if (e.target.classList.contains("reservationsContainer")) {

            const id = e.target.dataset.id;
            const ticket = ticketsByTechnician.find(t => t.id == id);

            document.getElementById("form-container").innerHTML = `
                <form id="reservation-form">
                    <h2>CREAR RESERVACION</h2>

                    <p>
                        Workspace:
                    </p>
                        <select id="Select-workspace" required>
                            <option value="salaA">SALA A</option>
                            <option value="salaB">SALA B</option>
                            <option value="salaC">SALA C</option>
                        </select>
                    <br>

                    <p>
                        Date:
                    </p>
                        <input id="date" type="date" required>
                    <br>

                    <p>
                        Star Hour:
                    </p>
                        <input id="starHour" type=""time required>
                    <br>

                    <p>
                        Star End:
                    </p>
                        <input id="endHour" type="time" required>
                    <br>

                    <p>
                        Reason:
                    </p>
                        <textarea id="reason"  required></textarea>
                    <br>

                    <button type="submit">Save</button>
                    <button type="button" id="btn-cancel-edit">Cancel</button>
                </form>
            `;

            document.getElementById("Select-workspace").value = workspace;
            document.getElementById("date").value = date;
            document.getElementById("starHour").value = starHour;
            document.getElementById("endHour").value = endHour;
            document.getElementById("reason").value = reason;

            document
                .getElementById("reservation-form")
                .addEventListener("submit", async (e) => {
                });

            document
                .getElementById("btn-cancel-edit")
                .addEventListener("click", () => {
                    document.getElementById("form-container").innerHTML = "";
                });
        }
    });
}


