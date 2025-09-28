let userPassword1 = document.getElementById("loginPassword1");
let userPassword2 = document.getElementById("loginPassword2");
let errorMsgInput = document.getElementById("error-msg-input");
let errorMsgEmpty = document.getElementById("error-msg-empty");

function checkPassword(event) {
  event.preventDefault();
  if (userPassword1.value.trim() == "" || userPassword2.value.trim() == "") {
    errorMsgEmpty.style.transform = "translateX(0px)";
    setTimeout(() => {
      errorMsgEmpty.style.transform = "translateX(340px)";
    }, 2000);
  } else if (userPassword1.value === userPassword2.value) {
    let userData = JSON.parse(localStorage.getItem("userData"));
    userData.password = userPassword1.value;
    localStorage.setItem("userData", JSON.stringify(userData));
    window.location.href = "login-4.html";
  } else {
    errorMsgInput.style.transform = "translateX(0px)";
    setTimeout(() => {
      errorMsgInput.style.transform = "translateX(340px)";
    }, 2000);
  }
}
