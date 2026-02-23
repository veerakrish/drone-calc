const express = require('express');
const calcs = require('./calculators');
const app = express();

app.use(express.json());
app.use(express.static('public'));

app.post('/api/recommend', (req, res) => {
    const pld = parseFloat(req.body.payloadWeight) || 0;
    const rec = calcs.recommendSystem(pld);
    
    const totalTakeoffWeight = rec.dryWeight + rec.batWeight + pld;
    const twr = (rec.thrustMax / totalTakeoffWeight).toFixed(2);
    
    // Safety Logic
    let status = "Optimal Performance";
    let statusColor = "#10b981"; // Green
    if (twr < 2.0) { 
        status = "Warning: Underpowered/Heavy"; 
        statusColor = "#f59e0b"; // Orange
    }
    if (twr < 1.2) { 
        status = "Danger: Cannot Lift Safely"; 
        statusColor = "#ef4444"; // Red
    }

    // Chart Data Generation
    const payloadPoints = [0, 0.5, 1.0, 2.0, 3.0, 5.0];
    const timePoints = payloadPoints.map(p => {
        const total = rec.dryWeight + rec.batWeight + p;
        const estAmps = total * 14; // Est 14A/kg for typical hover
        const capAh = parseFloat(rec.battery.match(/\d+/)[0]) / 1000 || 1.3;
        return calcs.calcFlightTime(capAh, estAmps).toFixed(1);
    });

    res.json({
        recommendation: rec,
        weights: { dry: rec.dryWeight, takeoff: totalTakeoffWeight.toFixed(2) },
        analysis: { twr, status, statusColor },
        chartData: { payloadPoints, timePoints }
    });
});

app.listen(3000, () => console.log('Drone platform active at http://localhost:3000'));
