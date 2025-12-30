let username = document.querySelector("#username")

let password = document.querySelector("#password")

let login = document.querySelector("#loginbut")

let error = document.querySelector("#error")
error.style.display = "none"
error.style.color = "red"

let error2 = document.querySelector("#error2")
error2.style.display = "none"
error2.style.color = "red"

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
const pass = ["d", "%", "t", "$", "y", "#", "w", "@", "q", "!"]
const num_pass = ["5", "9", "3", "1", "7", "8", "4", "2", "0", "6", "10"]
let d = ""


login.addEventListener("click", function (event) {
    event.preventDefault()
    let isAcceptable = username.value === "Poorya_2009" && password.value === "Admin2009"
    if (isAcceptable === true) {
        window.location.href = "../pages/Admin_page.html"
        error2.style.display = "none"
        error.style.display = "none"
    }
    else {
        for (i in all_accounts) {
            if (username.value === all_accounts[i].username && password.value === all_accounts[i].password) {
                notif_p.textContent = `   خوش اومدی  ${all_accounts[i].name}`
                notification.style.display = "flex"
                setTimeout(function () {
                    notification.style.display = "none"
                    window.location.href = "../index.html"
                    username.value = ""
                    password.value = ""
                }, 1000)

                phone_num = all_accounts[i].username
                for (j in phone_num) {
                    if (phone_num[j] === "0") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }
                    else if (phone_num[j] === "1") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }
                    else if (phone_num[j] === "2") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }
                    else if (phone_num[j] === "3") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }
                    else if (phone_num[j] === "4") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }
                    else if (phone_num[j] === "5") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }
                    else if (phone_num[j] === "6") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }
                    else if (phone_num[j] === "7") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }
                    else if (phone_num[j] === "8") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }
                    else if (phone_num[j] === "9") {
                        d += pass[phone_num[j]] + num_pass[j]
                    }

                }
                const user_token = { username: all_accounts[i].name, phone: d }
                localStorage.setItem("user_token", JSON.stringify(user_token))

            }
            
        }
    }
})



