let code1 = document.querySelector("#code")

let money = document.querySelector("#money")

let etebar = document.querySelector("#etebar")

let compelet = document.querySelector(".compelet")

compelet.style.display = "none"

let fulse = document.querySelector("#fulse")

fulse.addEventListener("click", function () {
    compelet.style.display = "none"
})

let pool = ""



let ID = ""

function D() {
    compelet.style.display = "none"
}

function p() {
    window.location = "https://poorix.runflare.run"

}

function t() {
    for (i in all_offer_data) {
        if (all_offer_data[i].code === code1.value) {
            
            console.log("ok")
            ID = all_offer_data[i].id
            pool = all_offer_data[i].Money + Number(money.value)
            etebar.textContent=pool+"اعتبار : تومان"
            console.log(pool)
            compelet.style.display = "flex"

            fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/poorix_card", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    Money: pool,
                    code: all_offer_data[i].code,
                }),

            })
                .then((res) => res.json())
                .then((data) => console.log("Created:", data));
            setTimeout(D, 3000)
            setTimeout(p, 3000)


            function delete_offer(id) {
                fetch(`https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/poorix_card/${id}`, {
                    method: "DELETE",
                })
                    .then((res) => res.json())
                    .then((data) => console.log("Created:", data));
            }
            delete_offer(ID)

        }
    }
}

let all_offer_data = []

function code_card() {
    fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/poorix_card", {
        method: "GET",

    })
        .then((res) => res.json())
        .then((data) => all_offer_data = data);
}


code_card()


let svg = document.querySelector(".taeed_icon")
svg.addEventListener("click", function s(event) {
    event.preventDefault()

    t()
})