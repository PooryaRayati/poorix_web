let sefareshat = document.querySelector(".line1")
let etebar = document.querySelector(".line2")
let click1 = document.querySelector(".click")
let click2 = document.querySelector(".click2")
let info_box = document.querySelector(".info_box")
let etebar_box = document.querySelector(".etebar_box")
let name1 = document.querySelector("#name")
let phone = document.querySelector("#phone")
let ok1 = document.querySelector("#ok1")
let div_order = document.querySelector(".card")
let div_card = document.querySelector(".card2")

let all_order = []
let your_order = []

function order() {
    fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products", {
        method: "GET",
    })
        .then((res) => res.json())
        .then((data) => all_order = data);

}


order()

function order_data() {
    div_order.innerHTML = ""
    

    for (i in all_order) {
        if (all_order[i].name_family === name1.value && all_order[i].phone === phone.value) {
            your_order.push(all_order[i])
        }
    }
    
    your_order.forEach(function (item) {
        let name_elem = document.createElement("h3")
        name_elem.textContent = item.mahsol

        let price_elem = document.createElement("h5")
        price_elem.textContent = item.money

        let agree_elem = document.createElement("h4")
        agree_elem.textContent = item.agree

        let o = document.createElement("hr")
        o.style.width = "70%"

        if (agree_elem.textContent == "درحال بررسی") {
            agree_elem.style.color = "red"
        }else if (agree_elem.textContent == "تایید نشده") {
            agree_elem.style.color = "red"
        }else {
            agree_elem.style.color = "green"
        }

        div_order.append(name_elem)
        div_order.append(price_elem)
        div_order.append(agree_elem)
        div_order.append(o)

    })
    your_order=[]
}

ok1.addEventListener("click", function (event) {
    event.preventDefault()
    order_data()

})

etebar.addEventListener("click", function (event) {
    event.preventDefault()
    click2.style.display = "flex"
    click1.style.display = "none"
    info_box.style.display = "none"
    etebar_box.style.display = "flex"
    div_order.style.display = "none"
    div_card.style.display = "flex"
    name1.value=""
    phone.value=""
    ok1.click()
})

sefareshat.addEventListener("click", function (event) {
    event.preventDefault()
    click2.style.display = "none"
    click1.style.display = "flex"
    info_box.style.display = "flex"
    etebar_box.style.display = "none"
    div_order.style.display = "flex"
    div_card.style.display = "none"
})
