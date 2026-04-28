const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./leads.json";


app.get("/leads", (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    res.json(data);
});


app.put("/leads/:id", (req, res) => {
    const leads = JSON.parse(fs.readFileSync(DATA_FILE));
    const leadId = parseInt(req.params.id);
    const { status } = req.body;

    const lead = leads.find(l => l.id === leadId);
    if (!lead) return res.status(404).json({ message: "Lead not found" });

    lead.status = status;
    fs.writeFileSync(DATA_FILE, JSON.stringify(leads, null, 2));
    res.json(lead);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
