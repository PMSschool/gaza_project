let userEmail = document.getElementById("loginEmail");
let userData = JSON.parse(localStorage.getItem("userData"));
console.log(userEmail.value);
let errorMsgEmail = document.getElementById("error-msg-email");
let errorMsgEmpty = document.getElementById("error-msg-empty");

function checkEmail(event) {
  event.preventDefault();
  if (userEmail.value.trim() === "") {
    errorMsgEmpty.style.transform = "translateX(0px)";
    setTimeout(() => {
      errorMsgEmpty.style.transform = "translateX(340px)"; // ترجع لمكانها
    }, 2000);
  } else if (userData && userEmail.value == userData.email) {
    window.location.href = "login-3.html";
  } else {
    errorMsgEmail.style.transform = "translateX(0px)";
    setTimeout(() => {
      errorMsgEmail.style.transform = "translateX(340px)"; // ترجع لمكانها
    }, 2000);
  }
}
// user1@gmail.com
