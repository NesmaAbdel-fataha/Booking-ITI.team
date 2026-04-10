// ================= Global Variables =================
var allDoctors = [];
var container = document.getElementById("doctorsContainer");
var searchInput = document.getElementById("search");

// ================= AJAX - Get Doctors =================
var xhr = new XMLHttpRequest();
xhr.open("GET", "https://randomuser.me/api/?results=30");

xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
        var response = JSON.parse(xhr.responseText);
        allDoctors = response.results;
        displayDoctors(allDoctors);
    }
};

xhr.send();

// ================= Display Doctors =================
function displayDoctors(doctors) {
    container.innerHTML = "";

    for (var i = 0; i < doctors.length; i++) {
        var doctor = doctors[i];

        container.innerHTML += `
            <div class="card">
                <img 
                    src="${doctor.picture.large}" 
                    class="doctor-img"
                    onclick='goToDetails(${JSON.stringify(doctor)})'
                >
                <h3>Dr. ${doctor.name.first} ${doctor.name.last}</h3>
                <p>${doctor.location.city}, ${doctor.location.country}</p>
                <div class="action">
                    <button class="book" onclick="addToAppointmentsByIndex(${i})">
                        Book
                    </button>
                    <button class="fav">Favorite</button>
                </div>
            </div>
        `;
    }
}





// ================= Check Login =================
function uloggIn() {
    return localStorage.getItem("loggedInUser") !== null;
}




// ================= Add to Appointments =================
function addToAppointments(doctor) {
    if (!uloggIn()) {
        alert("Please login first to book an appointment");
        window.location.href = "login.html";
        return;
    }

    var appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    var exists = appointments.some(function(a) {
        return a.login.uuid === doctor.login.uuid;
    });

    if (!exists) {
        appointments.push(doctor);
        localStorage.setItem("appointments", JSON.stringify(appointments));
        updateappointmentCount();
        alert(`Dr. ${doctor.name.first} added to appointments`);
    } else {
        alert("This doctor is already in your appointments");
    }
}

    function addToAppointmentsByIndex(index) {
    var doctor = allDoctors[index];
        addToAppointments(doctor);
    }
// ================= Update Appointment Count =================
function updateappointmentCount(){
    var buttons = document.querySelectorAll(".bookbtnn");
    var appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    buttons.forEach(function (btn) {
        btn.innerText = `Book appointments(${appointments.length})`;
    });
}




function goToDetails(doctor) {
    localStorage.setItem("selectedDoctor", JSON.stringify(doctor));
    window.location.href = "doctor-details.html";
}


// ================= Search Doctors =================
if (searchInput) {
    searchInput.onkeyup = function () {
        var value = searchInput.value.toLowerCase();
        var filteredDoctors = allDoctors.filter(function(doctor) {
            var fullName = doctor.name.first.toLowerCase() + " " + doctor.name.last.toLowerCase();
            return fullName.includes(value);
        });
        displayDoctors(filteredDoctors);
    };
}







document.querySelector(".book").onclick = function() {
    if (localStorage.getItem("loggedInUser") === null) {
        alert("Please login first to book an appointment");
        window.location.href = "login.html";
        return;
    }
    if(allDoctors.length > 0){
        var doctor = allDoctors[0]; 
    var exists = false;
    for (var i = 0; i < appointment.length; i++) {
    if (appointment[i].login.uuid === doctor.login.uuid) {
    exists = true;
    break;
    }
}
        if(!exists){
            cart.push(doctor);
            localStorage.setItem("appointments", JSON.stringify(appointment));
            updateappointmentCount();
       alert("`Dr. "+doctor.name.first+ "added to appointments");

        } else {
            alert("This doctor is already in your appointments");
        }
    }
};
// ================= Open Appointments Page =================
function openPage() {
    window.location.href = "appointments.html";
}
