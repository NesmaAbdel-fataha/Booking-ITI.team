
var container = document.getElementById("appointmentsContainer");

function displayAppointments() {
    var appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    container.innerHTML = "";

    if (appointments.length === 0) {
        container.innerHTML = "<p>You have no appointments</p>";
        return;
    }

    for (var i = 0; i < appointments.length; i++) {
        container.innerHTML +=
            "<div class='card'>" +
                "<img src='" + appointments[i].picture.large + "'>" +
                "<h3>Dr. " + appointments[i].name.first + " " + appointments[i].name.last + "</h3>" +
                "<p>" + appointments[i].location.city + ", " + appointments[i].location.country + "</p>" +
                "<button onclick='removeAppointment(" + i + ")' class='fav'>Cancel</button>" +
            "</div>";
    }
}

function removeAppointment(index) {
    var appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    appointments.splice(index, 1);
    localStorage.setItem("appointments", JSON.stringify(appointments));
    displayAppointments();
    updateappointmentCount(); 
}

function updateappointmentCount() {
    var countSpan = document.getElementById("cartCount");
    var appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    if (countSpan) {
        countSpan.innerText = appointments.length;
    }
}

displayAppointments();
updateappointmentCount();
