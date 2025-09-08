let simulationInterval;
let turbidityData = [];
let timeLabels = [];

const ctx = document.getElementById('overviewChart').getContext('2d');

// Create chart
const turbidityChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: timeLabels,
        datasets: [
            {
                label: 'Village Well A',
                data: [],
                borderColor: 'red',
                backgroundColor: 'rgba(255,0,0,0.2)',
                tension: 0.3
            },
            {
                label: 'Tube-well B',
                data: [],
                borderColor: 'green',
                backgroundColor: 'rgba(0,255,0,0.2)',
                tension: 0.3
            },
            {
                label: 'Community Tap C',
                data: [],
                borderColor: 'blue',
                backgroundColor: 'rgba(0,0,255,0.2)',
                tension: 0.3
            }
        ]
    },
    options: {
        responsive: true,
        scales: {
            y: { beginAtZero: true, title: { display: true, text: 'Turbidity (NTU)' } },
            x: { title: { display: true, text: 'Time (s)' } }
        }
    }
});

// Random number generator
function randomInRange(min, max) {
    return (Math.random() * (max - min) + min).toFixed(1);
}

// Start simulation
function startSimulation() {
    let t = 0;
    simulationInterval = setInterval(() => {
        t++;

        let turbA = randomInRange(2, 25);
        let turbB = randomInRange(2, 25);
        let turbC = randomInRange(2, 25);

        // Update labels
        document.getElementById("wellA").innerText = `Village Well A — pH: 7.2 | T: 27°C | Turb: ${turbA} NTU`;
        document.getElementById("wellB").innerText = `Tube-well B — pH: 7.5 | T: 28°C | Turb: ${turbB} NTU`;
        document.getElementById("tapC").innerText = `Community Tap C — pH: 6.9 | T: 26°C | Turb: ${turbC} NTU`;

        // Push data
        turbidityChart.data.labels.push(t);
        turbidityChart.data.datasets[0].data.push(turbA);
        turbidityChart.data.datasets[1].data.push(turbB);
        turbidityChart.data.datasets[2].data.push(turbC);

        // Keep last 15 points
        if (turbidityChart.data.labels.length > 15) {
            turbidityChart.data.labels.shift();
            turbidityChart.data.datasets.forEach(dataset => dataset.data.shift());
        }

        // Update chart
        turbidityChart.update();

        // Trigger alert if needed
        if (turbA > 20 || turbB > 20 || turbC > 20) {
            addAlert("Unsafe water detected! Turbidity too high.");
        }

    }, 1000);
}

// Stop simulation
function stopSimulation() {
    clearInterval(simulationInterval);
}

// Simulate symptom
function simulateSymptom() {
    addAlert("Symptom report added: 3 cases of diarrhea.");
}

// Force alert
function forceAlert() {
    addAlert("⚠️ Forced Alert: Outbreak risk detected.");
}

// Add alert
function addAlert(message) {
    let li = document.createElement("li");
    li.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    document.getElementById("alertList").appendChild(li);
}
