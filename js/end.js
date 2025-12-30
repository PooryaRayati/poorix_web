const name1 = document.querySelector("#name")
const phone = document.querySelector("#phone")
const mahsool = document.querySelector("#mahsool")
const price = document.querySelector("#price")
const price2 = document.querySelector("#price2")
const tk_code = document.querySelector("#tk_code")
const offer_price = document.querySelector("#offer_price")
const poorix_card = document.querySelector("#poorix_card")
const receive = document.querySelector("#receive")
const card_number = document.querySelector("#card_number")
const back = document.querySelector("#back")
const copy_box = document.querySelector(".ok_box")

const order2 = localStorage.getItem("order")
const order = JSON.parse(order2)

name1.style.color = "rgba(247, 78, 0, 1)"
name1.textContent = order.name

phone.style.color = "rgba(0, 72, 105, 1)"
phone.textContent = order.phone

mahsool.style.color = "rgba(102, 102, 102, 1)"
mahsool.textContent = order.mahsool

price.style.color = "rgba(0, 187, 47, 1)"
price.textContent = order.price

tk_code.style.color = "rgba(28, 119, 0, 1)"
tk_code.textContent = order.offer_code

offer_price.style.color = "rgba(255, 0, 0, 1)"
offer_price.textContent = order.tk_price

poorix_card.style.color = "rgba(102, 102, 102, 1)"
poorix_card.textContent = order.poorix_card

receive.style.color = "rgba(102, 102, 102, 1)"
receive.textContent = order.get

price2.style.color = "rgba(0, 131, 33, 1)"
price2.textContent = order.price + "  "


card_number.addEventListener("click", function () {
    navigator.clipboard.writeText(card_number.textContent)
    copy_box.style.display = "flex"
    setTimeout(function () {
        copy_box.style.display = "none"
    } , 2000)
})

back.addEventListener("click",function(){
    localStorage.removeItem("order")
    window.location = "../index.html"
})