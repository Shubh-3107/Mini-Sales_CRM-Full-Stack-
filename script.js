const API_URL = "http://localhost:3000/leads";
const leadsContainer = document.getElementById("leads");

async function fetchLeads() {
    const res = await fetch(API_URL);
    const leads = await res.json();
    displayLeads(leads);
}

function displayLeads(leads) {
    leadsContainer.innerHTML = "";

    leads.forEach(lead => {
        const div = document.createElement("div");
        div.className = "col-md-4";

        div.innerHTML = `
            <div class="card p-3">
                <h5>${lead.name}</h5>
                <p>📞 ${lead.phone}</p>
                <p>📧 ${lead.email}</p>
                <p class="status">Status: ${lead.status}</p>

                <a href="tel:${lead.phone}" class="btn btn-sm btn-primary">Call</a>
                <a href="mailto:${lead.email}" class="btn btn-sm btn-secondary">Email</a>

                <div class="mt-2">
                    <button class="btn btn-sm btn-success" onclick="updateStatus(${lead.id}, 'Sold')">Sold</button>
                    <button class="btn btn-sm btn-danger" onclick="updateStatus(${lead.id}, 'Not Sold')">Not Sold</button>
                </div>
            </div>
        `;
        leadsContainer.appendChild(div);
    });
}


async function updateStatus(id, status) {
    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
    });
    fetchLeads();
}

fetchLeads();
