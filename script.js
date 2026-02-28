const form = document.getElementById("employeeForm");
const table = document.getElementById("employeeTable");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Get input values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const department = document.getElementById("department").value;
    const salary = document.getElementById("salary").value;

    // Create new row
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td>${department}</td>
        <td>${salary}</td>
        <td><button onclick="deleteEmployee(this)">Delete</button></td>
    `;

    // Add row to table
    table.appendChild(row);

    // Clear form
    form.reset();
});

function deleteEmployee(button) {
    button.parentElement.parentElement.remove();
}