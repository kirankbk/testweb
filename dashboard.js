
/*=========================================
 DHANDAI ENTERPRISES
 Dashboard JavaScript
==========================================*/

document.addEventListener("DOMContentLoaded", function () {

    checkLogin();

    showUser();

    startClock();

    loadDashboard();

    loadAttendance();

    initializeSidebar();

});


/*=========================================
 CHECK LOGIN
==========================================*/

function checkLogin() {

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {

        alert("Please Login First");

        window.location.href = "index.html";

    }

}


/*=========================================
 SHOW LOGGED USER
==========================================*/

function showUser() {

    const user = localStorage.getItem("loginUser") || "Administrator";

    const lbl = document.getElementById("loggedUser");

    if (lbl) {

        lbl.innerHTML =

            `<i class="fa-solid fa-user"></i> Welcome, ${user}`;

    }

}


/*=========================================
 LIVE CLOCK
==========================================*/

function startClock() {

    updateClock();

    setInterval(updateClock, 1000);

}

function updateClock() {

    const now = new Date();

    const dateOptions = {

        weekday: "long",

        year: "numeric",

        month: "long",

        day: "numeric"

    };

    const currentDate = document.getElementById("currentDate");

    const currentTime = document.getElementById("currentTime");

    if (currentDate) {

        currentDate.innerHTML =
            now.toLocaleDateString("en-IN", dateOptions);

    }

    if (currentTime) {

        currentTime.innerHTML =
            now.toLocaleTimeString("en-IN");

    }

}


/*=========================================
 SIDEBAR
==========================================*/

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
 LOGOUT
==========================================*/

function logout() {

    if (confirm("Do you want to Logout?")) {

        localStorage.removeItem("isLoggedIn");

        localStorage.removeItem("loginUser");

        window.location.href = "index.html";

    }

}


/*=========================================
 DASHBOARD COUNTERS
==========================================*/

function loadDashboard() {

    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    if (employees.length == 0) {

        employees = [

            {
                id:1,
                name:"Rahul",
                salary:18000
            },

            {
                id:2,
                name:"Mahesh",
                salary:20000
            },

            {
                id:3,
                name:"Pooja",
                salary:17000
            },

            {
                id:4,
                name:"Kiran",
                salary:22000
            }

        ];

        localStorage.setItem("employees", JSON.stringify(employees));

    }

    if (attendance.length == 0) {

        attendance = [

            {id:1,status:"Present"},

            {id:2,status:"Present"},

            {id:3,status:"Absent"},

            {id:4,status:"Present"}

        ];

        localStorage.setItem("attendance", JSON.stringify(attendance));

    }

    const totalEmployees = employees.length;

    const present = attendance.filter(x => x.status == "Present").length;

    const absent = attendance.filter(x => x.status == "Absent").length;

    let salary = 0;

    employees.forEach(emp => {

        salary += Number(emp.salary);

    });

    setValue("empCount", totalEmployees);

    setValue("presentCount", present);

    setValue("absentCount", absent);

    setValue("salaryTotal", "₹ " + salary.toLocaleString());

}


/*=========================================
 LOAD ATTENDANCE TABLE
==========================================*/

function loadAttendance() {

    const tbody = document.getElementById("attendanceTable");

    if (!tbody) return;

    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    tbody.innerHTML = "";

    employees.forEach(emp => {

        const att = attendance.find(x => x.id == emp.id);

        const status = att ? att.status : "Absent";

        const color = status == "Present"
            ? "green"
            : "red";

        tbody.innerHTML += `

        <tr>

            <td>${emp.id}</td>

            <td>${emp.name}</td>

            <td style="color:${color};font-weight:bold;">

                ${status}

            </td>

            <td>

                ${status=="Present" ? "09:05 AM" : "--"}

            </td>

        </tr>

        `;

    });

}


/*=========================================
 COMMON FUNCTION
==========================================*/

function setValue(id,value){

    const obj=document.getElementById(id);

    if(obj){

        obj.innerHTML=value;

    }

}




// // const menuToggle = document.getElementById("menuToggle");
// // const sidebar = document.getElementById("sidebar");

// menuToggle.addEventListener("click", () => {
    // sidebar.classList.toggle("active");
// });


// /*==============================
 // LIVE DATE & TIME
// ===============================*/

// function updateClock(){
// debugger
    // const now = new Date();

    // const dateOptions = {

        // weekday:'long',

        // year:'numeric',

        // month:'long',

        // day:'numeric'

    // };

    // document.getElementById("currentDate").innerHTML =
        // now.toLocaleDateString('en-IN',dateOptions);

    // document.getElementById("currentTime").innerHTML =
        // now.toLocaleTimeString('en-IN');

// }

// updateClock();

// setInterval(updateClock,1000);


// /*==============================
 // MOBILE SIDEBAR
// ===============================*/

// const menuBtn=document.getElementById("menuBtn");

// const sidebar=document.getElementById("sidebar");

// menuBtn.addEventListener("click",function(){

    // sidebar.classList.toggle("active");

// });


// /*==============================
 // SHOW USER
// ===============================*/

// const loginUser=localStorage.getItem("loginUser");

// if(loginUser){

// document.getElementById("loggedUser").innerHTML=loginUser;

// }