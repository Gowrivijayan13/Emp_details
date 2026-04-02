let editId = null;

const BASE_URL = "http://localhost:3000";

// LOAD DATA
async function loadEmployees() {
  const res = await fetch(`${BASE_URL}/employees`);
  const data = await res.json();

  const table = document.getElementById("tableBody");
  table.innerHTML = "";

  data.forEach((emp) => {
    table.innerHTML += `
      <tr>
        <td>${emp.name}</td>
        <td>${emp.empid}</td>
        <td>${emp.email}</td>
        <td>${emp.joining_date}</td>
        <td>${emp.department}</td>
        <td>${emp.role}</td>
        <td>
          <button onclick="editEmployee('${emp._id}', '${emp.name}', '${emp.empid}', '${emp.email}', '${emp.joining_date}', '${emp.department}', '${emp.role}')">Edit</button>
          <button onclick="deleteEmployee('${emp._id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

// SAVE
async function saveEmployee() {
  const emp = {
    name: document.getElementById("name").value,
    empid: document.getElementById("empid").value,
    email: document.getElementById("email").value,
    joining_date: document.getElementById("joining_date").value,
    department: document.getElementById("department").value,
    role: document.getElementById("role").value,
  };

  if (editId) {
    await fetch(`${BASE_URL}/employees/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emp),
    });
    editId = null;
  } else {
    await fetch(`${BASE_URL}/employees`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emp),
    });
  }

  clearForm();
  loadEmployees();
}

// DELETE
async function deleteEmployee(id) {
  await fetch(`${BASE_URL}/employees/${id}`, {
    method: "DELETE",
  });
  loadEmployees();
}

// EDIT
function editEmployee(id, name, empid, email, joining_date, department, role) {
  document.getElementById("name").value = name;
  document.getElementById("empid").value = empid;
  document.getElementById("email").value = email;
  document.getElementById("joining_date").value = joining_date;
  document.getElementById("department").value = department;
  document.getElementById("role").value = role;

  editId = id;
}

// CLEAR
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("empid").value = "";
  document.getElementById("email").value = "";
  document.getElementById("joining_date").value = "";
  document.getElementById("department").value = "";
  document.getElementById("role").value = "";
}

// LOAD ON START
loadEmployees();
