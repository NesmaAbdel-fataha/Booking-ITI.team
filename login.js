
function register(name, email, password) {
  var users = JSON.parse(localStorage.getItem("users")) || [];


  var exists = users.find(function(u) {
    return u.email === email;
  });

  if (exists) {
    alert("Email already registered. Please login.");
    return false;
  }


  users.push({ name: name, email: email, password: password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Account created successfully! Please login.");
  window.location.href = "./login.html";
  return true;
}

function login(email, password) {
  var users = JSON.parse(localStorage.getItem("users")) || [];
  var user = users.find(function(u) {
    return u.email === email && u.password === password;
  });

  if (user) {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    alert("Welcome back " + user.name + "!");
    window.location.href = "./index.html";
    return true;
  } else {
    alert("Invalid email or password");
    return false;
  }
}


  var signupform = document.querySelector("#signupForm");
if (signupform) {
  signupform.addEventListener("submit", function(e) {
    e.preventDefault();
    var name = document.querySelector("#signupName").value.trim();
    var email = document.querySelector("#signupEmail").value.trim();
    var password = document.querySelector("#signupPassword").value.trim();
    var confirmPassword = document.querySelector("#signupConfirmPassword").value.trim();
     var emailregex =  /^[a-zA-Z0-9]{3,}@[a-zA-Z0-9]{3,}.(com|net|edu|org)$/;
  
     var passwordregex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


    if (!emailregex.test(email)) {
      alert("Please enter a valid email address!");
      return;
    }
    if (!passwordregex.test(password)) {
    alert("Password must contain uppercase, lowercase, number and special character");
    return;
}


    if (password !== confirmPassword) {
      alert(" Passwords do not match!");
      return;
    }

    register(name, email, password);
  });
}

var loginform = document.querySelector("#loginForm");
if (loginform) {
  loginform.addEventListener("submit", function(e) {
    e.preventDefault();
    var email = document.querySelector("#loginEmail").value.trim();
    var password = document.querySelector("#loginPassword").value.trim();
    login(email, password);
  });
}
