let students = JSON.parse(localStorage.getItem("students")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || {};

function addStudent() {
    const name = document.getElementById("studentName").value.trim();

    if (name === "") {
        alert("Please enter student name");
        return;
    }

    students.push(name);
    localStorage.setItem("students", JSON.stringify(students));
    document.getElementById("studentName").value = "";
    loadAttendanceTable();
}

function loadAttendanceTable() {
    const table = document.getElementById("attendanceTable");
    table.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student}</td>
            <td>
                <select id="status-${index}">
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                </select>
            </td>
        `;
        table.appendChild(row);
    });
}

function saveAttendance() {
    const date = document.getElementById("attendanceDate").value;

    if (date === "") {
        alert("Please select a date");
        return;
    }

    attendance[date] = [];

    students.forEach((student, index) => {
        const status = document.getElementById(`status-${index}`).value;
        attendance[date].push({ name: student, status });
    });

    localStorage.setItem("attendance", JSON.stringify(attendance));
    displayRecords();
    alert("Attendance Saved Successfully");
}

function displayRecords() {
    const recordsDiv = document.getElementById("records");
    recordsDiv.innerHTML = "";

    for (let date in attendance) {
        let html = `<h3>Date: ${date}</h3><ul>`;
        attendance[date].forEach(record => {
            html += `<li>${record.name} - 
                <span class="${record.status === "Present" ? "present" : "absent"}">
                ${record.status}
                </span></li>`;
        });
        html += "</ul>";
        recordsDiv.innerHTML += html;
    }
}

loadAttendanceTable();
displayRecords();
