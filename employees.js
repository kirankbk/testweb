/*=========================================
 DHANDAI ENTERPRISES
 Employee Management System
 employee.js (Part 1)
==========================================*/

let employees = [];
let editingEmployeeId = null;

/*=========================================
 PAGE LOAD
=========================================*/

document.addEventListener("DOMContentLoaded", () => {
	debugger
const menuToggle = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
    loadEmployees();
initializeSidebar();
    generateEmployeeId();

    previewPhoto();

});


menuToggle.addEventListener("click", () => {
	debugger
    sidebar.classList.toggle("active");
});


function initializeSidebar() {

    const menuBtn = document.getElementById("menuBtn");

    const sidebar = document.getElementById("sidebar");

    if (menuBtn && sidebar) {

        menuBtn.addEventListener("click", function () {

            sidebar.classList.toggle("active");

        });

    }

}
/*=========================================
 LOAD EMPLOYEES
=========================================*/

function loadEmployees() {

    const data = localStorage.getItem("employees");

    employees = data ? JSON.parse(data) : [];

}


/*=========================================
 SAVE LOCAL STORAGE
=========================================*/

function saveLocalStorage() {

    localStorage.setItem("employees", JSON.stringify(employees));

}


/*=========================================
 GENERATE EMPLOYEE ID
=========================================*/

function generateEmployeeId() {

    const nextId = employees.length + 1;

    const empId = "EMP" + String(nextId).padStart(4, "0");

    document.getElementById("empId").value = empId;

}


/*=========================================
 SAVE EMPLOYEE
=========================================*/

function saveEmployee() {

    const emp = {

        id: document.getElementById("empId").value,

        name: document.getElementById("empName").value.trim(),

        mobile: document.getElementById("empMobile").value.trim(),

        email: document.getElementById("empEmail").value.trim(),

        gender: document.getElementById("empGender").value,

        department: document.getElementById("empDepartment").value,

        designation: document.getElementById("empDesignation").value.trim(),

        joiningDate: document.getElementById("joiningDate").value,

        salary: document.getElementById("empSalary").value,

        address: document.getElementById("empAddress").value.trim(),

        photo: document.getElementById("photoPreview").src,

        status: "Active"

    };

    if (!validateEmployee(emp)) {

        return;

    }

    employees.push(emp);

    saveLocalStorage();

    alert("Employee Saved Successfully.");

    clearForm();

    generateEmployeeId();

    // Part 2
    if (typeof displayEmployees === "function") {

        displayEmployees();

    }

}


/*=========================================
 VALIDATION
=========================================*/

function validateEmployee(emp) {

    if (emp.name === "") {

        alert("Enter Employee Name");

        return false;

    }

    if (emp.mobile.length !== 10) {

        alert("Enter Valid Mobile Number");

        return false;

    }

    if (emp.department === "") {

        alert("Select Department");

        return false;

    }

    if (emp.salary === "") {

        alert("Enter Salary");

        return false;

    }

    return true;

}


/*=========================================
 PHOTO PREVIEW
=========================================*/

function previewPhoto() {

    const fileInput = document.getElementById("empPhoto");

    if (!fileInput) return;

    fileInput.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (e) {

            document.getElementById("photoPreview").src = e.target.result;

        };

        reader.readAsDataURL(file);

    });

}


/*=========================================
 CLEAR FORM
=========================================*/

function clearForm() {

    document.getElementById("employeeForm").reset();

    document.getElementById("photoPreview").src = "images/user.png";

    editingEmployeeId = null;

}


/*=========================================
 TOTAL EMPLOYEES
=========================================*/

function getTotalEmployees() {

    return employees.length;

}


/*=========================================
 PART 2
 DISPLAY EMPLOYEE TABLE
=========================================*/

function displayEmployees() {

    const tableBody = document.getElementById("employeeTableBody");
    const totalEmployees = document.getElementById("totalEmployees");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    if (employees.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align:center;padding:25px;">
                    No Employee Found
                </td>
            </tr>
        `;

        if (totalEmployees) {
            totalEmployees.innerHTML = 0;
        }

        return;
    }

    employees.forEach((emp, index) => {

        tableBody.innerHTML += `

        <tr>

            <td>${emp.id}</td>

            <td>

                <img src="${emp.photo}"
                     class="emp-photo">

            </td>

            <td>${emp.name}</td>

            <td>${emp.mobile}</td>

            <td>${emp.department}</td>

            <td>${emp.designation}</td>

            <td>${formatDate(emp.joiningDate)}</td>

            <td>₹ ${Number(emp.salary).toLocaleString()}</td>

            <td>

                <span class="${getStatusClass(emp.status)}">

                    ${emp.status}

                </span>

            </td>

            <td>

                <button
                    class="btn-view"
                    onclick="viewEmployee(${index})">

                    <i class="fa-solid fa-eye"></i>

                </button>

                <button
                    class="btn-edit"
                    onclick="editEmployee(${index})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="btn-delete"
                    onclick="deleteEmployee(${index})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

    if (totalEmployees) {

        totalEmployees.innerHTML = employees.length;

    }

}


/*=========================================
 SEARCH EMPLOYEE
=========================================*/

function searchEmployee() {

    const keyword = document
        .getElementById("employeeSearch")
        .value
        .toLowerCase();

    const rows =
        document.querySelectorAll("#employeeTableBody tr");

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        row.style.display =
            text.includes(keyword)
            ? ""
            : "none";

    });

}


/*=========================================
 FORMAT DATE
=========================================*/

function formatDate(dateValue) {

    if (!dateValue) return "-";

    const date = new Date(dateValue);

    return date.toLocaleDateString("en-IN", {

        day: "2-digit",

        month: "short",

        year: "numeric"

    });

}


/*=========================================
 STATUS CLASS
=========================================*/

function getStatusClass(status) {

    switch (status) {

        case "Active":

            return "status-active";

        case "Inactive":

            return "status-inactive";

        case "Leave":

            return "status-leave";

        default:

            return "status-active";

    }

}


/*=========================================
 PAGE LOAD
=========================================*/

window.addEventListener("load", function () {

    loadEmployees();

    displayEmployees();

});

/*=========================================
 PART 3
 EDIT EMPLOYEE
=========================================*/

function editEmployee(index) {

    const emp = employees[index];

    if (!emp) return;

    editingEmployeeId = index;

    document.getElementById("empId").value = emp.id;
    document.getElementById("empName").value = emp.name;
    document.getElementById("empMobile").value = emp.mobile;
    document.getElementById("empEmail").value = emp.email;
    document.getElementById("empGender").value = emp.gender;
    document.getElementById("empDepartment").value = emp.department;
    document.getElementById("empDesignation").value = emp.designation;
    document.getElementById("joiningDate").value = emp.joiningDate;
    document.getElementById("empSalary").value = emp.salary;
    document.getElementById("empAddress").value = emp.address;

    if (emp.photo) {

        document.getElementById("photoPreview").src = emp.photo;

    }

    // Button Toggle

    document.getElementById("saveBtn").style.display = "none";

    document.getElementById("updateBtn").style.display = "inline-block";

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/*=========================================
 UPDATE EMPLOYEE
=========================================*/

function updateEmployee() {

    if (editingEmployeeId === null) {

        alert("Please select an employee first.");

        return;

    }

    const emp = {

        id: document.getElementById("empId").value,

        name: document.getElementById("empName").value.trim(),

        mobile: document.getElementById("empMobile").value.trim(),

        email: document.getElementById("empEmail").value.trim(),

        gender: document.getElementById("empGender").value,

        department: document.getElementById("empDepartment").value,

        designation: document.getElementById("empDesignation").value.trim(),

        joiningDate: document.getElementById("joiningDate").value,

        salary: document.getElementById("empSalary").value,

        address: document.getElementById("empAddress").value.trim(),

        photo: document.getElementById("photoPreview").src,

        status: employees[editingEmployeeId].status

    };

    if (!validateEmployee(emp)) {

        return;

    }

    employees[editingEmployeeId] = emp;

    saveLocalStorage();

    displayEmployees();

    alert("Employee Updated Successfully.");

    clearEmployeeForm();

}
function clearForm() {

    clearEmployeeForm();

}

/*=========================================
 CLEAR FORM
=========================================*/

function clearEmployeeForm() {

    document.getElementById("employeeForm").reset();

    document.getElementById("photoPreview").src = "images/user.png";

    editingEmployeeId = null;

    generateEmployeeId();

    document.getElementById("saveBtn").style.display = "inline-block";

    document.getElementById("updateBtn").style.display = "none";

}

/*=========================================
 PART 3B
 VIEW EMPLOYEE
=========================================*/

function viewEmployee(index) {

    const emp = employees[index];

    if (!emp) {

        alert("Employee not found.");

        return;

    }

    let details = "";

    details += "==============================\n";
    details += "EMPLOYEE DETAILS\n";
    details += "==============================\n\n";

    details += "Employee ID : " + emp.id + "\n";
    details += "Name : " + emp.name + "\n";
    details += "Mobile : " + emp.mobile + "\n";
    details += "Email : " + emp.email + "\n";
    details += "Gender : " + emp.gender + "\n";
    details += "Department : " + emp.department + "\n";
    details += "Designation : " + emp.designation + "\n";
    details += "Joining Date : " + emp.joiningDate + "\n";
    details += "Salary : ₹" + Number(emp.salary).toLocaleString() + "\n";
    details += "Status : " + emp.status + "\n";
    details += "Address : " + emp.address;

    alert(details);

}


/*=========================================
 DELETE EMPLOYEE
=========================================*/

function deleteEmployee(index) {

    if (index < 0 || index >= employees.length) {

        alert("Employee not found.");

        return;

    }

    const emp = employees[index];

    const confirmDelete = confirm(

        "Are you sure you want to delete?\n\n" +

        "Employee : " + emp.name +

        "\nEmployee ID : " + emp.id

    );

    if (!confirmDelete) {

        return;

    }

    employees.splice(index, 1);

    saveLocalStorage();

    displayEmployees();

    generateEmployeeId();

    alert("Employee Deleted Successfully.");

}


/*=========================================
 DELETE ALL EMPLOYEES
=========================================*/

function deleteAllEmployees() {

    if (employees.length === 0) {

        alert("No Employee Available.");

        return;

    }

    if (confirm("Delete ALL Employees?")) {

        employees = [];

        saveLocalStorage();

        displayEmployees();

        clearEmployeeForm();

        generateEmployeeId();

        alert("All Employees Deleted Successfully.");

    }

}