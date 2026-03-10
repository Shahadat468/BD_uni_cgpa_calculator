let chart;

function selectUniversity(uni) {
    localStorage.setItem("university", uni);
    window.location.href = "calculator.html";
}

// ADDED: List of names to display which university was chosen
const universityNames = {
    diu: "Daffodil International University",
    nsu: "North South University",
    brac: "BRAC University",
    aiub: "AIUB",
    uiu: "United International University",
    ewu: "East West University"
};

// ADDED: This runs when calculator.html opens to display the chosen university
window.onload = () => {
    let uni = localStorage.getItem("university");
    let uniElement = document.getElementById("selectedUni");
    if (uniElement && uni) {
        uniElement.innerText = `Calculating for: ${universityNames[uni]}`;
    }
};

// 100% VERIFIED AGAINST YOUR SCREENSHOTS
const gradingSystems = {
    diu: [
        { min: 80, grade: "A+", point: 4.00 }, { min: 75, grade: "A", point: 3.75 },
        { min: 70, grade: "A-", point: 3.50 }, { min: 65, grade: "B+", point: 3.25 },
        { min: 60, grade: "B", point: 3.00 }, { min: 55, grade: "B-", point: 2.75 },
        { min: 50, grade: "C+", point: 2.50 }, { min: 45, grade: "C", point: 2.25 },
        { min: 40, grade: "D", point: 2.00 }, { min: 0, grade: "F", point: 0.00 }
    ],
    nsu: [
        { min: 93, grade: "A", point: 4.00 }, { min: 90, grade: "A-", point: 3.70 },
        { min: 87, grade: "B+", point: 3.30 }, { min: 83, grade: "B", point: 3.00 },
        { min: 80, grade: "B-", point: 2.70 }, { min: 77, grade: "C+", point: 2.30 },
        { min: 73, grade: "C", point: 2.00 }, { min: 70, grade: "C-", point: 1.70 },
        { min: 67, grade: "D+", point: 1.30 }, { min: 60, grade: "D", point: 1.00 },
        { min: 0, grade: "F", point: 0.00 }
    ],
    brac: [
        { min: 97, grade: "A+", point: 4.00 }, { min: 90, grade: "A", point: 4.00 },
        { min: 85, grade: "A-", point: 3.70 }, { min: 80, grade: "B+", point: 3.30 },
        { min: 75, grade: "B", point: 3.00 }, { min: 70, grade: "B-", point: 2.70 },
        { min: 65, grade: "C+", point: 2.30 }, { min: 60, grade: "C", point: 2.00 },
        { min: 57, grade: "C-", point: 1.70 }, { min: 55, grade: "D+", point: 1.30 },
        { min: 52, grade: "D", point: 1.00 }, { min: 50, grade: "D-", point: 0.70 },
        { min: 0, grade: "F", point: 0.00 }
    ],
    aiub: [
        { min: 90, grade: "A+", point: 4.00 }, { min: 85, grade: "A", point: 3.75 },
        { min: 80, grade: "B+", point: 3.50 }, { min: 75, grade: "B", point: 3.25 },
        { min: 70, grade: "C+", point: 3.00 }, { min: 65, grade: "C", point: 2.75 },
        { min: 60, grade: "D+", point: 2.50 }, { min: 50, grade: "D", point: 2.25 },
        { min: 0, grade: "F", point: 0.00 }
    ],
    uiu: [
        { min: 90, grade: "A", point: 4.00 }, { min: 86, grade: "A-", point: 3.67 },
        { min: 82, grade: "B+", point: 3.33 }, { min: 78, grade: "B", point: 3.00 },
        { min: 74, grade: "B-", point: 2.67 }, { min: 70, grade: "C+", point: 2.33 },
        { min: 66, grade: "C", point: 2.00 }, { min: 62, grade: "C-", point: 1.67 },
        { min: 58, grade: "D+", point: 1.33 }, { min: 55, grade: "D", point: 1.00 },
        { min: 0, grade: "F", point: 0.00 }
    ],
    ewu: [
        { min: 80, grade: "A+", point: 4.00 }, { min: 75, grade: "A", point: 3.75 },
        { min: 70, grade: "A-", point: 3.50 }, { min: 65, grade: "B+", point: 3.25 },
        { min: 60, grade: "B", point: 3.00 }, { min: 55, grade: "B-", point: 2.75 },
        { min: 50, grade: "C+", point: 2.50 }, { min: 45, grade: "C", point: 2.25 },
        { min: 40, grade: "D", point: 2.00 }, { min: 0, grade: "F", point: 0.00 }
    ]
};

function generateInputs() {
    let count = parseInt(document.getElementById("courseCount").value);
    if (!count || count < 1) return;

    let method = document.getElementById("method").value;
    let uni = localStorage.getItem("university") || 'diu';
    let container = document.getElementById("inputs");
    
    container.innerHTML = ""; 
    document.getElementById("calcBtn").style.display = "block";

    let optionsHTML = gradingSystems[uni].map(g => `<option value="${g.grade}">${g.grade} (${g.point.toFixed(2)})</option>`).join('');

    for (let i = 1; i <= count; i++) {
        let inputField = method === "marks" 
            ? `<input type="number" id="marks${i}" placeholder="0-100" min="0" max="100" onkeypress="if(event.key === 'Enter') calculateGPA()">`
            : `<select id="marks${i}" onkeypress="if(event.key === 'Enter') calculateGPA()">${optionsHTML}</select>`;

        container.innerHTML += `
            <div class="course">
                <h3>Course ${i}</h3>
                <div><label>Course Name</label><input type="text" id="name${i}" placeholder="e.g. CSE101" onkeypress="if(event.key === 'Enter') calculateGPA()"></div>
                <div><label>Credits</label><input type="number" id="credit${i}" placeholder="3" value="3" step="0.5" min="0.5" onkeypress="if(event.key === 'Enter') calculateGPA()"></div>
                <div><label>${method === "marks" ? "Marks Scored (%)" : "Grade Received"}</label>${inputField}</div>
            </div>`;
    }
}

function calculateGPA() {
    let count = parseInt(document.getElementById("courseCount").value);
    let uni = localStorage.getItem("university") || 'diu';
    let method = document.getElementById("method").value;
    let system = gradingSystems[uni];
    
    let tbody = document.querySelector("#resultTable tbody");
    tbody.innerHTML = "";
    document.getElementById("resultTable").style.display = "table";

    let totalPoints = 0, totalCredits = 0;
    let labels = [], values = [], colors = [];

    const getColor = (p) => {
        if (p >= 4.0) return "#064e3b";
        if (p >= 3.7) return "#15803d";
        if (p >= 3.3) return "#22c55e";
        if (p >= 3.0) return "#84cc16";
        if (p >= 2.6) return "#fde047";
        if (p >= 2.3) return "#eab308";
        if (p >= 2.0) return "#f97316";
        if (p >= 1.3) return "#ea580c";
        if (p >= 0.7) return "#ef4444";
        return "#991b1b";
    };

    for (let i = 1; i <= count; i++) {
        let name = document.getElementById(`name${i}`).value || `Course ${i}`;
        let credit = parseFloat(document.getElementById(`credit${i}`).value) || 0;
        
        if (credit < 0) credit = 0;
        
        let point = 0, grade = "F";
        
        if (method === "marks") {
            let marksScored = parseFloat(document.getElementById(`marks${i}`).value) || 0;
            
            if (marksScored < 0) marksScored = 0;
            if (marksScored > 100) marksScored = 100;
            
            let result = system.find(s => marksScored >= s.min) || system[system.length - 1];
            point = result.point;
            grade = result.grade;
        } else {
            let val = document.getElementById(`marks${i}`).value;
            let result = system.find(s => s.grade === val);
            point = result ? result.point : 0;
            grade = result ? result.grade : "F";
        }

        totalCredits += credit;
        totalPoints += (point * credit);

        tbody.innerHTML += `<tr><td>${name}</td><td>${credit}</td><td>${grade}</td><td>${point.toFixed(2)}</td></tr>`;
        
        labels.push(name);
        values.push(point);
        colors.push(getColor(point));
    }

    let finalGPA = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
    document.getElementById("gpa").innerText = `Total Credits: ${totalCredits} | Final CGPA: ${finalGPA}`;

    labels.push("OVERALL CGPA");
    values.push(parseFloat(finalGPA));
    colors.push("#0ea5e9");

    drawChart(labels, values, colors);
}

function drawChart(labels, data, colors) {
    if (chart) chart.destroy();
    
    // Custom plugin to draw numbers on top of the bars
    const barTopLabels = {
        id: 'barTopLabels',
        afterDatasetsDraw(chart) {
            const { ctx } = chart;
            chart.data.datasets.forEach((dataset, i) => {
                const meta = chart.getDatasetMeta(i);
                meta.data.forEach((bar, index) => {
                    const dataValue = dataset.data[index];
                    ctx.fillStyle = '#e2e8f0'; // Light text color to match your theme
                    ctx.font = 'bold 13px "Segoe UI", sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'bottom';
                    // Draw the text slightly above the bar (bar.y - 6)
                    ctx.fillText(dataValue.toFixed(2), bar.x, bar.y - 6);
                });
            });
        }
    };
    
    chart = new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Grade Points",
                data: data,
                backgroundColor: colors,
                borderRadius: 6,
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.1)"
            }]
        },
        options: {
            responsive: true,
            layout: {
                padding: {
                    top: 20 // Added padding at the top so the 4.00 text doesn't get cut off
                }
            },
            scales: {
                y: { beginAtZero: true, max: 4, grid: { color: "#334155" }, ticks: { color: "#94a3b8" } },
                x: { grid: { display: false }, ticks: { color: "#94a3b8" } }
            },
            plugins: { legend: { display: false }, tooltip: { padding: 10 } }
        },
        plugins: [barTopLabels] // Activate the custom plugin here
    });
}