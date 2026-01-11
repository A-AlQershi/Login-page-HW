let regUsername;
let regPassword;
let fullName;

document.getElementById("loginTab").addEventListener("click", function () {
  document.getElementById("loginTab").className = "loginActive";
  document.getElementById("registerTab").className = "registerInactive";
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("regMessage").style.display = "none";
  document.getElementById("logMessage").style.display = "none";
});

document.getElementById("registerTab").addEventListener("click", function () {
  document.getElementById("registerTab").className = "registerActive";
  document.getElementById("loginTab").className = "loginInactive";
  document.getElementById("registerForm").style.display = "block";
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("regMessage").className = "";
  document.getElementById("logMessage").className = "";
});

document.getElementById("Register").addEventListener("click", function () {
  regUsername = document.getElementById("regUsername").value;
  regPassword = document.getElementById("regPassword").value;
  fullName = document.getElementById("fullName").value;
  document.getElementById("regMessage").innerHTML =
    "Account created successfully!";
  document.getElementById("regMessage").className = "success";
  document.getElementById("regMessage").style.display = "block";
});

document.getElementById("login").addEventListener("click", function () {
  let logUsername = document.getElementById("logUsername").value;
  let logPassword = document.getElementById("logPassword").value;
  if (logUsername === regUsername && logPassword === regPassword) {
    document.getElementById("logMessage").innerHTML = `Hello, ${fullName}!`;
    document.getElementById("logMessage").className = "success";
    document.getElementById("logMessage").style.display = "block";
  } else {
    document.getElementById("logMessage").innerHTML = "Wrong credentials!";
    document.getElementById("logMessage").className = "error";
    document.getElementById("logMessage").style.display = "block";
  }
});
