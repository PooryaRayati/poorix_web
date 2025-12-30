let mahsol = document.querySelector("#mahsol")

let name1 = document.querySelector("#name")

let phone = document.querySelector("#phone")

let p_location = document.getElementById("check1")

let your_location = document.getElementById("check2")

let address_div = document.querySelector(".address_div")

let money = document.querySelector("#money")

let address = document.querySelector(".explain")
address_div.style.display = "none"

let compelet = document.querySelector(".compelet")

compelet.style.display = "none"

let fulse = document.querySelector("#fulse")

let receive = ""

function handleCheckbox(currentCheckbox, otherCheckboxId) {
    if (currentCheckbox.checked) {
        // اگر چک باکس فعلی فعال شد، دیگری را غیرفعال کن
        document.getElementById(otherCheckboxId).checked = false;
    }
    // در غیر این صورت (اگر آن را غیرفعال کرد)، کاری نکن تا کاربر بتواند یکی را انتخاب کند
}

fulse.addEventListener("click", function () {
    compelet.style.display = "none"
})

isChecked = your_location.checked
isChecked2 = p_location.checked



function D() {
    compelet.style.display = "none"
}

function p() {
    window.location = "https://poorix.runflare.run"

}

function ty() {
    address_div.style.display = "block"
}

function tp() {
    address_div.style.display = "none"
}


let svg = document.querySelector(".taeed_icon")
svg.addEventListener("click", function s(event) {
    event.preventDefault()


    if (phone.value.length === 11) {
        let isChecked = your_location.checked
        let isChecked2 = p_location.checked
        compelet.style.display = "flex"
        if (isChecked2 === true) {
            receive = "تحویل درب شرکت پوریکس"
        }
        else if (isChecked === true) {
            receive = "تحویل درب خانه"
            address_div.style.display = "flex"
        }
        else {

        }

        fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/poorix_card", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                Money: Number(money.value),
            }),
        })
            .then((res) => res.json())
            .then((data) => console.log("Created:", data));

        fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name_family: name1.value,
                phone: phone.value,
                mahsol: mahsol.textContent,
                Money: money.value,
                Receive: receive,
                address: address.value,
            }),
        })
            .then((res) => res.json())
            .then((data) => console.log("Created:", data));
        setTimeout(D, 3000)
        setTimeout(p, 3000)
        // } else {
        //     fulse2.style.display = "flex"
    }

})




