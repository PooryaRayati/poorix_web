let username = document.querySelector("#name_family")
let password = document.querySelector("#password")
let phone = document.querySelector("#phone")
const ok = document.querySelector(".taeed_icon")
const error1 = document.querySelector("#error")
const error2 = document.querySelector("#error2")
const error3 = document.querySelector("#error3")
const notification = document.querySelector(".notification")
const notif_p = document.querySelector("#notif_p")

let all_accounts = []


function call_accounts() {
    fetch("https://693eeba012c964ee6b6eb40d.mockapi.io/accounts", {
        method: "GET",

    })
        .then((res) => res.json())
        .then((data) => all_accounts = data);
}

call_accounts()

let acces = true

ok.addEventListener("click", function () {
    if (username.value.length != 0 && password.value.length >= 8 && phone.value.length === 11) {
        for (i in all_accounts) {
            if (all_accounts[i].username != phone.value && all_accounts[i].name != username.value) {
                acces = true
            } else {
                acces = false
            }
        }
        if (all_accounts[i].username != phone.value && all_accounts[i].name != username.value && acces === true) {
            error1.style.display = "none"
            error2.style.display = "none"
            error3.style.display = "none"
            notif_p.textContent = ` ثبت شد ${username.value} کاربر`
            notification.style.display = "flex"
            setTimeout(function () {
                notification.style.display = "none"
                window.location.href = "../pages/taeed.html"
            }, 1000)
            fetch("https://693eeba012c964ee6b6eb40d.mockapi.io/accounts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: username.value,
                    username: phone.value,
                    password: password.value,
                }),

            })
                .then((res) => res.json())
                .then((data) => console.log("Created:", data));

            username.value = ""
            phone.value = ""
            password.value = ""
        } else {
            notif_p.textContent = ` خطا در ثبت اطلاعات`
            notification.style.display = "flex"
            setTimeout(function () {
                notification.style.display = "none"
            }, 2000)
        }


    } else {
        if (username.value.length === 0) {
            error2.style.display = "block"
        } else {
            error2.style.display = "none"
        }
        if (phone.value.length != 11) {
            error1.style.display = "block"
        } else {
            error1.style.display = "none"
        }
        if (password.value.length < 8) {
            error3.style.display = "block"
        } else {
            error3.style.display = "none"
        }
    }
})