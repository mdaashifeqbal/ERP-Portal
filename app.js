const user = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const button = document.querySelector("#register");
const loginButton = document.getElementById("login");
let userValue = "";
let emailValue = "";
let passwordValue = "";
let emptyString="";

button.addEventListener("click", () => {
  event.preventDefault();
  userValue = user.value;
  emailValue = email.value;
  passwordValue = password.value;
  localStorage.setItem("user", userValue);
  localStorage.setItem("email", emailValue);
  localStorage.setItem("password", passwordValue);
  if (userValue.trim().length > 5 &&emailValue.trim().length > 5 &&passwordValue.trim().length > 5)
  {
    alert("Register successful go to login page")
    user.value=emptyString;
    email.value=emptyString;
    password.value=emptyString;
  }
  else{
    alert("check required conditions");
  }
});
loginButton.addEventListener("click",()=>{
   setTimeout(()=>{
    window.open('loginPage.html','_self');
   },1000)
})
 
 