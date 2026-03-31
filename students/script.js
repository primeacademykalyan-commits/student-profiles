let students = JSON.parse(localStorage.getItem("students")) || [];

function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}

// ✅ FIXED COUNTER (works on ALL pages)
function updateCounter() {
  const counters = document.querySelectorAll("#studentCount");
  counters.forEach(c => {
    c.innerText = students.length;
  });
}

// ADD STUDENT
function addStudent() {
  const name = document.getElementById("name")?.value.trim();
  const standard = document.getElementById("standard")?.value.trim();
  const phone = document.getElementById("phone")?.value.trim();
  const fees = document.getElementById("fees")?.value.trim();

  if (!name || !standard || !phone || !fees) {
    alert("Fill all fields!");
    return;
  }

  students.push({
    name,
    standard,
    phone,
    totalFees: Number(fees),
    payments: []
  });

  saveData();

  document.getElementById("name").value = "";
  document.getElementById("standard").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("fees").value = "";

  loadAll();
}

// CALCULATIONS
function getPaid(s) {
  return s.payments.reduce((sum, p) => sum + p, 0);
}

function getRemaining(s) {
  return s.totalFees - getPaid(s);
}

// PROFILE NAV
function openProfile(index) {
  localStorage.setItem("selectedStudent", index);
  window.location.href = "profile.html";
}

// DASHBOARD
function loadDashboard() {
  const table = document.getElementById("tableBody");
  if (!table) return;

  table.innerHTML = "";

  students.forEach((s, i) => {
    table.innerHTML += `
      <tr>
        <td class="name-link" onclick="openProfile(${i})">${s.name}</td>
        <td>${s.standard}</td>
        <td>${s.phone}</td>
        <td>₹${s.totalFees}</td>
        <td>₹${getPaid(s)}</td>
        <td>₹${getRemaining(s)}</td>
        <td>${getRemaining(s) <= 0 ? "Paid" : "Pending"}</td>
        <td><button onclick="deleteStudent(${i})">🗑️</button></td>
      </tr>
    `;
  });
}

// PROFILE
function loadProfile() {
  const box = document.getElementById("profileBox");
  const list = document.getElementById("paymentList");

  if (!box || !list) return;

  const index = localStorage.getItem("selectedStudent");
  const s = students[index];

  if (!s) return;

  box.innerHTML = `
    <h2>${s.name}</h2>
    <p>Standard: ${s.standard}</p>
    <p>Phone: ${s.phone}</p>
    <p>Total Fees: ₹${s.totalFees}</p>
    <p>Paid: ₹${getPaid(s)}</p>
    <p>Remaining: ₹${getRemaining(s)}</p>
  `;

  list.innerHTML = "";
  s.payments.forEach((p, i) => {
    list.innerHTML += `<li>Payment ${i+1}: ₹${p}</li>`;
  });
}

// DELETE
function deleteStudent(i) {
  students.splice(i, 1);
  saveData();
  loadAll();
}

// REPORT
function loadReport() {
  const box = document.getElementById("reportBox");
  if (!box) return;

  let totalFees = 0;
  let paidFees = 0;

  students.forEach(s => {
    totalFees += s.totalFees;
    paidFees += getPaid(s);
  });

  box.innerHTML = `
    <h3>Total Students: ${students.length}</h3>
    <h3>Total Fees: ₹${totalFees}</h3>
    <h3>Collected: ₹${paidFees}</h3>
    <h3>Pending: ₹${totalFees - paidFees}</h3>
  `;
}

// FEES
function loadFees() {
  const table = document.getElementById("feesTable");
  if (!table) return;

  table.innerHTML = "";

  students.forEach(s => {
    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.standard}</td>
        <td>₹${s.totalFees}</td>
        <td>₹${getPaid(s)}</td>
        <td>₹${getRemaining(s)}</td>
      </tr>
    `;
  });
}

// INSTALLMENTS
function loadInstallments() {
  const select = document.getElementById("studentSelect");
  const table = document.getElementById("installTable");

  if (!select || !table) return;

  select.innerHTML = "";
  table.innerHTML = "";

  students.forEach((s, i) => {
    select.innerHTML += `<option value="${i}">${s.name}</option>`;

    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>₹${s.totalFees}</td>
        <td>₹${getPaid(s)}</td>
        <td>₹${getRemaining(s)}</td>
      </tr>
    `;
  });
}

// ADD INSTALLMENT
function addInstallment() {
  const index = document.getElementById("studentSelect")?.value;
  const amount = document.getElementById("installAmount")?.value;

  if (!amount) {
    alert("Enter amount!");
    return;
  }

  students[index].payments.push(Number(amount));

  saveData();

  document.getElementById("installAmount").value = "";

  loadAll();
}

// LOAD EVERYTHING (ORDER FIXED)
function loadAll() {
  updateCounter();   // ✅ ALWAYS FIRST
  loadDashboard();
  loadReport();
  loadFees();
  loadInstallments();
  loadProfile();
}

// RUN
loadAll();