
const toggleBtn = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');
const phone_number = document.querySelector(".phone-number");
const number = phone_number.textContent
const copy = document.querySelector(".copy")
const exit = document.querySelector("#exit")
const li_exit = document.querySelector("#li_exit")
exit.style.color = "red"
exit.style.backgroundColor = "rgba(209, 206, 206, 1)"

toggleBtn.addEventListener('click', () => {
    menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
});

// بستن منو با کلیک بیرون از منو
document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggleBtn.contains(e.target)) {
        menu.style.display = 'none';
    }
});

function c(){
    copy.style.display = "none"
}

phone_number.addEventListener("click",function(){
    navigator.clipboard.writeText(number)
    copy.style.display = "block"
    setTimeout(c,1500)
})

if (localStorage.getItem("user_token") === null){
    li_exit.style.display = "none"
}else{
    li_exit.style.display = "block"
}

exit.addEventListener("click",function(){
    localStorage.removeItem("user_token")
})
