let explain = document.querySelector(".explain")

// explain.style.textAline = "rtl"
function D() {
    compelet.style.display = "none"
    window.location = "../index.html"
}


let compelet = document.querySelector(".compelet")
compelet.style.display = "none"

let fulse = document.querySelector("#fulse")
let but = document.querySelector(".sabt")
let phone = document.querySelector("#phone")
let name1 = document.querySelector("#name1")
let fulse2 = document.querySelector(".fulse2")
fulse2.style.color = "black"
fulse.addEventListener("click", function () {
    compelet.style.display = "none"
})

but.addEventListener("click", function (event) {
    if (phone.value.length === 11) {
        event.preventDefault()
        compelet.style.display = "flex"
        console.log(explain.value)
        fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                o: "------------------------------------------------------",
                name_family: name1.value,
                phone: phone.value,
                form:explain.value,
            }),
        })
            .then((res) => res.json())
            .then((data) => console.log("Created:", data));
        setTimeout(D, 2000)
        fulse2.style.display = "none"
        phone.value = ""
        name1.value = ""
        explain.value = ""
    } else {
        fulse2.style.display = "flex"
    }
})