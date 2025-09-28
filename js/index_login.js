const fixedEmail = "user1@gmail.com";

if (!localStorage.getItem("userData")) {
  let userData = {
    email: fixedEmail,
    password: "123",
  };
  localStorage.setItem("userData", JSON.stringify(userData));
}

function saveDataAnsdValidation(event) {
  event.preventDefault();

  let enteredEmail = document.getElementById("loginEmail").value;
  let enteredPassword = document.getElementById("loginPassword").value;

  let userData = JSON.parse(localStorage.getItem("userData"));

  if (
    userData &&
    enteredEmail === userData.email &&
    enteredPassword === userData.password
  ) {
    window.location.href = "dashboard.html";
  } else {
    if (!document.getElementById("errorMsg")) {
      let span = document.createElement("span");
      span.id = "errorMsg";
      span.textContent = "الرجاء تسجيل البيانات بشكل صحيح";
      let error = document.querySelector(".login .error");
      error.style.display = "flex";
      error.appendChild(span);
    }
  }
}

// forgot password
let forgot = document.querySelector(".forgot");
if (forgot) {
  forgot.onclick = () => {
    window.location.href = "login-2.html";
  };
}
