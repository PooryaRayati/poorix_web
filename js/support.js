const form = document.querySelector(".form")
const login_warning = document.querySelector(".login_warning")
const first_name = document.querySelector("#first_name")
const last_name = document.querySelector("#last_name")
const phone_num = document.querySelector("#phone_num")
const cause = document.querySelector("#cause")
const submit = document.querySelector(".submit")
const notification = document.querySelector(".notification")
const notif_p = document.querySelector("#notif_p")
const user_p = document.querySelector("#user_p")
const user_message = document.querySelector(".user_message")


let all_ticket = []
function get_ticket() {
    fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/ticket", {
        method: "GET",
    })
        .then((res) => res.json())
        .then((data) => all_ticket = data);

}
get_ticket()

function recive(){
    for(i in all_ticket){
        if(all_ticket[i].name === d[0] && all_ticket[i].last_name === d[1] || all_ticket[i].phone === h){
            user_message.style.display = "flex"
            user_p.textContent = all_ticket[i].discription
        }
    }
}

setTimeout(recive , 1500)


const user = localStorage.getItem("user_token")
const user_token2 = JSON.parse(user)

let phone = ""
let user_name = ""
if (user_token2 != null) {
    form.style.display = "flex"
    phone = user_token2.phone
    user_name = user_token2.username
} else if (user_token2 == null) {
    form.style.display = "none"
    login_warning.style.display = "flex"
}

let d = user_token2.username.split(" ")
first_name.value = d[0]
last_name.value = d[1]


const pass = ["d", "%", "t", "$", "y", "#", "w", "@", "q", "!"]
const num_pass = ["5", "9", "3", "1", "7", "8", "4", "2", "0", "6", "10"]

let h = ""
for (k in phone) {
    if (phone[k] === "d" && k % 2 === 0) {
        h += "0"
    } else if (phone[k] === "%" && k % 2 === 0) {
        h += "1"
    } else if (phone[k] === "t" && k % 2 === 0) {
        h += "2"
    } else if (phone[k] === "$" && k % 2 === 0) {
        h += "3"
    } else if (phone[k] === "y" && k % 2 === 0) {
        h += "4"
    } else if (phone[k] === "#" && k % 2 === 0) {
        h += "5"
    } else if (phone[k] === "w" && k % 2 === 0) {
        h += "6"
    } else if (phone[k] === "@" && k % 2 === 0) {
        h += "7"
    } else if (phone[k] === "1" && k % 2 === 0) {
        h += "8"
    } else if (phone[k] === "!" && k % 2 === 0) {
        h += "9"
    }
}

phone_num.value = h


submit.addEventListener("click", function () {
    if (first_name.value.length != 0 && last_name.value.length != 0 && phone_num.value.length !=0 && cause.value.length !=0 ) {
        notif_p.textContent = "تیکت شما با موفقیت ثبت شد"
        notification.style.display = "flex"
        notif_p.style.color = "rgba(136, 255, 0, 1)"
        setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 2000)
        fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/ticket", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: first_name.value,
                last_name: last_name.value,
                phone: phone_num.value,
                discription: cause.value,
                Admin_Answer: "❌"
            }),
        })
        user_message.style.display = "flex"
        user_p.textContent = cause.value
        cause.value = ""
    }
    else{
        notif_p.textContent = "همه ی اطلاعات را به درستی وارد کنید"
        notification.style.display = "flex"
        notif_p.style.color = "rgba(255, 71, 71, 1)"
        setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 2000)
    }

})