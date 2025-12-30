


function delete_offer(id) {
    fetch(`https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/poorix_card/${id}`, {
        method: "DELETE",
    })
        
}




function D() {
    compelet.style.display = "none"
}

function p() {
    window.location = "https://poorix.runflare.run"
}

let all_code_card = []

function code_card() {
    fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/poorix_card", {
        method: "GET",

    })
        .then((res) => res.json())
        .then((data) => all_code_card = data);
}

code_card()








let all_offer_data = []

function offer() {
    fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/offer", {
        method: "GET",

    })
        .then((res) => res.json())
        .then((data) => all_offer_data = data);

}

offer()


let ID = ""

function offer_data_delete() {
    for (i in all_offer_data) {
        if (takhfif.value.toLowerCase() === all_offer_data[i].offer_code) {
            ID = all_offer_data[i].id
            function delete_offer(id) {
                fetch(`https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/offer/${id}`, {
                    method: "DELETE",
                })
                    
            }
            delete_offer(ID)

        }
    }
}






let mahsol = document.querySelector("#mahsol")

let name1 = document.querySelector("#name")

let phone = document.querySelector("#phone")

let facktor = document.querySelector("#facktor")

let compelet = document.querySelector(".compelet")

let web_card = document.querySelector(".web_card")

let inp_card = document.querySelector(".inp_card")

compelet.style.display = "none"

let fulse = document.querySelector("#fulse")

let money = document.querySelector("#moneys")

let tk = money.textContent

let takhfif = document.querySelector(".takfif")



let p_location = document.getElementById("check1")

let your_location = document.getElementById("check2")

let tk_code = ""

let receive = ""

let address_div = document.querySelector(".address_div")

let address = document.querySelector(".explain")
address_div.style.display = "none"

let discrip = document.querySelector(".discrip")


let mahsol_name = document.querySelector(".m_name")

let sefaresh_name = document.querySelector(".s_name")

let sefaresh_card = document.querySelector(".ok")

let sefaresh_phone = document.querySelector(".s_phone")

let sefaresh_takhfif = document.querySelector(".s_takfif")

let sefaresh_price = document.querySelector(".s_price")

let skip = document.querySelector(".skip")

let cancel = document.querySelector(".cancel")

let loader = document.querySelector(".loader_div")

let fulse2 = document.querySelector(".fulse2")

let off_code = "❌"
let tk_price = "❌0 تومان ❌"
// facktor.addEventListener("click",function (){
//     let a =true
// })

function handleCheckbox(currentCheckbox, otherCheckboxId) {
    if (currentCheckbox.checked) {
        // اگر چک باکس فعلی فعال شد، دیگری را غیرفعال کن
        document.getElementById(otherCheckboxId).checked = false;
    }
    // در غیر این صورت (اگر آن را غیرفعال کرد)، کاری نکن تا کاربر بتواند یکی را انتخاب کند
}

function ty() {
    address_div.style.display = "block"
}

function tp() {
    address_div.style.display = "none"
}



isChecked = your_location.checked
isChecked2 = p_location.checked


const pass = ["d", "%", "t", "$", "y", "#", "w", "@", "q", "!"]
const num_pass = ["5", "9", "3", "1", "7", "8", "4", "2", "0", "6", "10"]


const user = localStorage.getItem("user_token")
const user_token2 = JSON.parse(user)
let d = ""
let user_name = ""
if (user_token2 != null){
    d = user_token2.phone
    user_name = user_token2.username
}


let h = ""
for (k in d) {
    if (d[k] === "d" && k % 2 === 0) {
        h += "0"
    } else if (d[k] === "%" && k % 2 === 0) {
        h += "1"
    } else if (d[k] === "t" && k % 2 === 0) {
        h += "2"
    } else if (d[k] === "$" && k % 2 === 0) {
        h += "3"
    } else if (d[k] === "y" && k % 2 === 0) {
        h += "4"
    } else if (d[k] === "#" && k % 2 === 0) {
        h += "5"
    } else if (d[k] === "w" && k % 2 === 0) {
        h += "6"
    } else if (d[k] === "@" && k % 2 === 0) {
        h += "7"
    } else if (d[k] === "1" && k % 2 === 0) {
        h += "8"
    } else if (d[k] === "!" && k % 2 === 0) {
        h += "9"
    }
}
name1.value = user_name
phone.value = h


if (isChecked2 === true) {
    receive = "تحویل درب شرکت پوریکس"
}
else if (isChecked === true) {
    receive = "تحویل درب خانه"
    address_div.style.display = "flex"
}
else {

}


web_card.addEventListener("click", function () {
    inp_card.style.display = "block"
    web_card.style.display = "none"
})


fulse.addEventListener("click", function () {
    compelet.style.display = "none"
})

let v = ""

let svg = document.querySelector(".taeed_icon")
svg.addEventListener("click", function s(event) {
    event.preventDefault()
    


    if (phone.value.length === 11) {
        sefaresh_card.style.display = "flex"
        mahsol_name.textContent = mahsol.textContent
        sefaresh_name.textContent = name1.value
        sefaresh_phone.textContent = phone.value
        sefaresh_price.textContent = money.textContent
        v = sefaresh_price.textContent.replace(/\D/g, "");
        let isChecked = your_location.checked
        let isChecked2 = p_location.checked
        discrip.style.display = "none"

        if (isChecked2 === true) {
            receive = "تحویل درب شرکت پوریکس"
        }
        else if (isChecked === true) {
            receive = "تحویل درب خانه"
        }
        else {

        }
        for (k in all_offer_data) {
            if (takhfif.value.toLowerCase() === all_offer_data[k].offer_code) {
                tk = money.textContent
                off_code = all_offer_data[k].offer_code
                tk_price = all_offer_data[k].tk_p
                tk_code = all_offer_data[k].offer_code + "  " + all_offer_data[k].tk_p
                sefaresh_takhfif.textContent = all_offer_data[k].tk_p
                sefaresh_takhfif.style.color = "green"
            }
        }

    } else {
        fulse2.style.display = "flex"
    }

})



skip.addEventListener("click", function (event) {
    compelet.style.display = "flex"
    loader.style.display = "flex"
    event.preventDefault()
    offer_data_delete()
    let correct_code = "❌"
    for (i in all_code_card) {
        if (inp_card.value.toLowerCase() === all_code_card[i].code) {
            correct_code = all_code_card[i].code
            console.log(all_code_card[i].Money)
            let ID_CARD = all_code_card[i].id
            if (Number(v) <= all_code_card[i].Money) {
                correct_code += " ||||  پرداخت شده ✔"
                let pool = all_code_card[i].Money - Number(v)
                fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/poorix_card", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        Money: pool,
                        code: all_code_card[i].code,
                    }),

                })
                    .then((res) => res.json())
                    .then((data) => console.log("Created:", data));

                delete_offer(ID_CARD)

            } else {
                correct_code += " ||||| - " + all_code_card[i].Money
                let pool = 0
                fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/poorix_card", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        Money: pool,
                        code: all_code_card[i].code,
                    }),

                })
                    

                delete_offer(ID_CARD)


            }

        }
    }

    let order = {}
    order.name = name1.value
    order.phone = phone.value
    order.mahsool = mahsol.textContent
    order.price = tk
    order.offer_code = off_code
    order.tk_price = tk_price
    order.poorix_card = correct_code
    order.get = receive
    localStorage.setItem("order",JSON.stringify(order))

    fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            o: "--------------------",
            name_family: name1.value,
            money: tk,
            phone: phone.value,
            mahsol: mahsol.textContent,
            Receive: receive,
            tk_code: tk_code,
            address: address.value,
            poorix_card: correct_code,
            agree: "درحال بررسی",
        }),
    })

        
    setTimeout(D, 3000)
    // setTimeout(p, 3000)
    setTimeout(function (){window.location = "../pages/end_page.html"}, 3000)
})

cancel.addEventListener("click", function () {
    sefaresh_card.style.display = "none"
    discrip.style.display = "flex"
})


