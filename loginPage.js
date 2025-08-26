const user = document.getElementById("username");
const pass = document.getElementById("password");
const button = document.querySelector("#login");
const registerButton = document.getElementById("register");
let userName;
let password;
let userNamefromLOcal;
let passwordFromLocal;
button.addEventListener("click", () => {
  event.preventDefault();
  userName = user.value;
  password = pass.value;
  console.log(userName);
  console.log(password);
  userNamefromLOcal = localStorage.getItem("user");
  passwordFromLocal = localStorage.getItem("password");
  console.log(userNamefromLOcal);
  console.log(passwordFromLocal);

  if (userName === userNamefromLOcal && password === passwordFromLocal) {
    setTimeout(() => {
      window.open("erpPortal.html",'_self');
    }, 1000);
  } else {
    alert("check username and password again");
  }
});

registerButton.addEventListener("click", () => {
  setTimeout(() => {
    window.open("index.html",'_self');
  }, 1000);
});
