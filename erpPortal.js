 const button=document.querySelector('button');
 console.log(button)
 button.addEventListener("click",()=>{
    let userchoice=confirm("Are you sure want to logout");
    if(userchoice)
    {
        setTimeout(()=>{
            window.open('loginPage.html','_self');
            localStorage.clear();
        },1000)
    }
 })
 