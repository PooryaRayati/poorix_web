

let card_inp = document.querySelector("#poorix_card")
let ok2 = document.querySelector("#ok2")
let div_card2 = document.querySelector(".card2")



let all_card = []
let your_card = []

function card() {
    fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/poorix_card", {
        method: "GET",
    })
        .then((res) => res.json())
        .then((data) => all_card = data);

}

card()

function card_data() {
    div_order.innerHTML = ""
    

    for (i in all_card) {
        if (all_card[i].code === card_inp.value.toLowerCase()) {
            your_card.push(all_card[i])
        }
    }
    
    your_card.forEach(function (item) {
        let name_elem2 = document.createElement("h3")
        name_elem2.textContent = "اعتبار کارت شما"
        let price_elem2 = document.createElement("h3")
        price_elem2.textContent = "   تومان   "+item.Money
        price_elem2.style.color = "blue"
        div_card2.append(name_elem2)
        div_card2.append(price_elem2)

    })
    your_card=[]
}

ok2.addEventListener("click", function (event){
    event.preventDefault()
    card_data()
})