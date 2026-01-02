const tk_code = document.querySelector("#tk_code")
const user_n = document.querySelector("#user_n")
const order_n = document.querySelector("#order_n")
const dontok_order = document.querySelector("#dontok_order")
const no_seen = document.querySelector("#no_seen")
const accept_order = document.querySelector("#accept_order")
const n_order = document.querySelector("#n_order")
const card_order1 = document.querySelector(".card_order1")
const card_order2 = document.querySelector(".card_order2")
const user_card = document.querySelector(".users_card")
const notification = document.querySelector(".notification")
const notif_p = document.querySelector("#notif_p")
const admin = "پوریا"
const review_box = document.querySelector(".review_box")
const num_o_order_sp = document.querySelector(".num_o_order_sp")
const num_o_ticket_sp = document.querySelector(".num_o_ticket_sp")
const review_box_ac = document.querySelector(".review_box_ac")
const review_box_un = document.querySelector(".review_box_un")
const tk_codes = document.querySelector(".tk_codes")
const order_boxes = document.querySelector(".order_boxes")
const but1_review = document.querySelector("#but1_review")
const but2_review = document.querySelector("#but2_review")
const but3_review = document.querySelector("#but3_review")
const back = document.querySelector(".back")
const back2 = document.querySelector(".back2")
const back3 = document.querySelector(".back3")
const offer_inp = document.querySelector("#offer_inp_inp")
const random_btn = document.querySelector("#random_btn")
const code_off = document.querySelector("#code_off")
const sub_mit = document.querySelector("#sub_mit")
const menu_but = document.querySelector("#menu_but")
const support_carousel = document.querySelector(".support_box")

const row1 = document.querySelector("#row1")
const row2 = document.querySelector("#row2")
const row3 = document.querySelector("#row3")
const row4 = document.querySelector("#row4")
const row5 = document.querySelector("#row5")
const row6 = document.querySelector("#row6")


const row1_box = document.querySelector(".row1_box")
const row2_box = document.querySelector(".row2_box")
const row3_box = document.querySelector(".row3_box")
const row4_box = document.querySelector(".row4_box")
const row5_box = document.querySelector(".row5_box")
const row6_box = document.querySelector(".row6_box")

const menu = document.querySelector(".menu")
const close = document.querySelector("#close")

let notif_order = 0
let notif_ticket = 0
num_o_order_sp.textContent = notif_order
num_o_ticket_sp.textContent = notif_ticket


menu_but.addEventListener("click", function () {
    if (menu.style.display === "block") {
        menu.style.display = "none"
    }
    else {
        menu.style.display = "block"
    }
})


close.addEventListener("click", function () {
    menu.style.display = "none"
})



let all_offer_data = []
let all_user_data = []
let all_order = []
let all_products = []
let all_offer_data_call = []
let all_ticket = []

function offer() {
    fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/offer", {
        method: "GET",

    })
        .then((res) => res.json())
        .then((data) => all_offer_data = data);

    fetch("https://693eeba012c964ee6b6eb40d.mockapi.io/accounts", {
        method: "GET",

    })
        .then(response => {
            if (!response.ok) {
                throw new Error("به مشکل برخوردیم دو باره تلاش کنید")
            }
            return response.json();
        })
        .then(data2 => all_user_data = data2)
        .catch(error => {
            console.log(error)
            notif_p.textContent = "خطا در برقراری ارتباط"
            notif_p.style.color = "rgba(255, 0, 0, 1)"
            notification.style.display = "flex"
            setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 6000)
        })



    fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products", {
        method: "GET",
    })
        .then((res) => res.json())
        .then((data) => all_order = data);

    fetch("https://693eeba012c964ee6b6eb40d.mockapi.io/products", {
        method: "GET",
    })
        .then((res) => res.json())
        .then((data) => all_products = data);




    fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/offer", {
        method: "GET",

    })
        .then((res) => res.json())
        .then((data) => all_offer_data_call = data);

    fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/ticket", {
        method: "GET",
    })
        .then((res) => res.json())
        .then((data) => all_ticket = data);


    notif_p.textContent = `   خوش اومدی  ${admin}`
    notification.style.display = "flex"
    setTimeout(function () { notification.style.display = "none" }, 2000)
}

offer()

function get_product() {
    let jn = 0
    for (r in all_products) {
        jn++
        n_order.textContent = jn
        const svgNS2 = "http://www.w3.org/2000/svg";
        const svg2 = document.createElementNS(svgNS2, "svg");
        const svg2_box = document.createElement("div")
        svg2_box.style.position = "absolute"
        svg2_box.style.left = "10px"
        svg2_box.style.top = "3px"
        svg2.setAttribute("width", "24");
        svg2.setAttribute("height", "24");
        svg2.setAttribute("viewBox", "0 0 24 24");
        const path12 = document.createElementNS(svgNS2, "path");
        path12.setAttribute("fill", "currentColor");
        path12.setAttribute("d", "M19 4h-3.5l-1-1h-5l-1 1H5v2h14M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6z");
        svg2.appendChild(path12)
        const m = document.createElement("div")
        const h = document.createElement("div")

        h.setAttribute("class", "class_for_jsdiv")
        m.setAttribute("class", "class_for_jsdiv")
        const br = document.createElement("br")
        const br2 = document.createElement("br")
        const p_name = document.createElement("p")
        const p_name_box = document.createElement("div")
        p_name.textContent = all_products[r].name
        m.style.backgroundColor = "rgba(202, 202, 202, 1)"
        m.style.height = "30px"
        h.style.borderRadius = "10px"
        m.style.borderRadius = "10px"
        h.style.backgroundColor = "rgba(163, 255, 217, 1)"
        h.style.height = "30px"
        svg2.style.color = "red"
        p_name_box.append(p_name)
        svg2_box.append(svg2)
        // m.append(svg)
        // h.append(svg)
        if (r % 2 === 0) {
            m.append(svg2_box)
            m.append(p_name)
            card_order1.append(m, br2)

        } else if (r % 2 === 1) {
            h.append(svg2_box)
            h.append(p_name)
            card_order2.append(h, br)
        }
        let id_Del = all_products[r].id
        svg2.addEventListener("click", function () {
            m.remove()
            h.remove()
            fetch(`https://693eeba012c964ee6b6eb40d.mockapi.io/products/${id_Del}`, {
                method: "DELETE",
            })
            notif_p.textContent = "با موفقیت حذف شد"
            notification.style.display = "flex"
            setTimeout(function () { notification.style.display = "none" }, 2000)
        })

    }
}







let g = 0
let k = 0
let b = 0
let a = 0
let y = 0
let x = 0
function s() {
    for (i in all_offer_data) {
        x++
        tk_code.textContent = x
    }
    for (j in all_user_data) {
        y++
        user_n.textContent = y
    }
    for (l in all_order) {
        a++
        order_n.textContent = a
        if (all_order[l].agree === "رد شده") {
            b++
            dontok_order.textContent = b
        } else if (all_order[l].agree === "درحال بررسی") {
            k++
            no_seen.textContent = k
        }
        else if (all_order[l].agree === "تایید شده") {
            g++
            accept_order.textContent = g
        }
    }
}

function get_users() {
    for (data in all_user_data) {
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("width", "24");
        svg.setAttribute("height", "24");
        svg.setAttribute("viewBox", "0 0 24 24");
        const path1 = document.createElementNS(svgNS, "path");
        path1.setAttribute("fill", "currentColor");
        path1.setAttribute("d", "M19 4h-3.5l-1-1h-5l-1 1H5v2h14M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6z");
        svg.appendChild(path1)
        svg.style.color = "red"
        const user_boxes = document.createElement("div")
        const user_box_n = document.createElement("div")
        user_box_n.style.width = "22%"
        user_box_n.style.color = "rgba(199, 0, 0, 1)"
        const user_box_p = document.createElement("div")
        user_box_p.style.width = "22%"
        const user_box_num = document.createElement("div")
        user_box_num.style.width = "22%"
        user_box_num.style.color = "rgba(0, 94, 47, 1)"
        const svg_box = document.createElement("div")
        svg_box.style.width = "15%"
        svg_box.style.display = "flex"
        svg_box.style.justifyContent = "start"
        user_box_p.setAttribute("class", "box_cent")
        user_box_n.setAttribute("class", "box_cent")
        user_box_num.setAttribute("class", "box_cent")

        user_box_n.append(all_user_data[data].name)
        user_box_p.append(all_user_data[data].password)
        user_box_num.append(all_user_data[data].username)
        svg_box.append(svg)
        user_boxes.append(svg_box, user_box_num, user_box_p, user_box_n)
        user_card.append(user_boxes)
        user_boxes.setAttribute("class", "user_boxes_style")
        let id = all_user_data[data].id
        svg.addEventListener("click", function () {
            user_boxes.remove()
            fetch(`https://693eeba012c964ee6b6eb40d.mockapi.io/accounts/${id}`, {
                method: "DELETE",
            })
            notif_p.textContent = "با موفقیت حذف شد"
            notification.style.display = "flex"
            setTimeout(function () { notification.style.display = "none" }, 2000)
        })
    }
    for (re_data in all_order) {
        if (all_order[re_data].agree === "درحال بررسی") {
            notif_order++
            const divs = document.createElement("div")
            divs.setAttribute("class", "divs_js")
            const div1 = document.createElement("div")
            const div2 = document.createElement("div")
            const div3 = document.createElement("div")
            const div4 = document.createElement("div")
            const div5 = document.createElement("div")
            const div6 = document.createElement("div")
            const div7 = document.createElement("div")
            const div8 = document.createElement("div")
            const div9 = document.createElement("div")
            const div10 = document.createElement("div")

            const sp1 = document.createElement("span")
            const sp3 = document.createElement("span")
            const sp4 = document.createElement("span")
            const sp5 = document.createElement("span")
            const sp6 = document.createElement("span")
            const sp7 = document.createElement("span")
            const sp8 = document.createElement("span")
            const sp9 = document.createElement("span")
            const sp10 = document.createElement("span")
            const sp11 = document.createElement("span")
            const sp12 = document.createElement("span")
            const sp13 = document.createElement("span")
            const sp14 = document.createElement("span")
            const sp15 = document.createElement("span")
            const sp16 = document.createElement("span")
            const sp17 = document.createElement("span")
            const sp18 = document.createElement("span")
            const sp19 = document.createElement("span")
            const sp20 = document.createElement("span")
            const accept_but = document.createElement("button")
            accept_but.append("✔")
            accept_but.style.width = "100px"
            accept_but.style.backgroundColor = "green"
            accept_but.style.marginRight = "10px"
            accept_but.style.borderRadius = "10px"
            const not_accept_but = document.createElement("button")
            not_accept_but.append("❌")
            not_accept_but.style.width = "100px"
            not_accept_but.style.backgroundColor = "red"
            not_accept_but.style.borderRadius = "10px"

            sp1.textContent = "نام و نام خانوادگی "
            const sp2 = document.createElement("span")
            sp2.textContent = all_order[re_data].name_family
            div1.append(sp1, " : ", sp2)

            sp3.textContent = "شماره تلفن"
            sp4.style.color = "blue"
            sp4.textContent = all_order[re_data].phone
            div2.append(sp3, " : ", sp4)

            sp5.textContent = "نام محصول"
            sp6.textContent = all_order[re_data].mahsol
            div3.append(sp5, " : ", sp6)

            sp7.textContent = "قیمت"
            sp8.style.color = "green"
            sp8.textContent = all_order[re_data].money
            div4.append(sp7, " : ", sp8)

            sp9.textContent = "محل تحویل"
            sp10.textContent = all_order[re_data].Receive
            div5.append(sp9, " : ", sp10)

            sp11.textContent = "تخفیف"
            sp12.textContent = all_order[re_data].tk_code
            div6.append(sp11, " : ", sp12)


            sp13.textContent = "آدرس"
            sp14.textContent = all_order[re_data].address
            div7.append(sp13, " : ", sp14)

            sp15.textContent = "پوریکس کارت"
            sp16.textContent = all_order[re_data].poorix_card
            div8.append(sp15, " : ", sp16)

            sp17.textContent = "وضعیت"
            sp18.style.color = "orange"
            sp18.textContent = all_order[re_data].agree
            div9.append(sp17, " : ", sp18)

            div10.append(accept_but, not_accept_but)


            divs.append(div1)
            divs.append(div2)
            divs.append(div3)
            divs.append(div4)
            divs.append(div5)
            if (all_order[re_data].tk_code != "") {
                divs.append(div6)
            }
            if (all_order[re_data].address != "") {
                divs.append(div7)
            }
            divs.append(div8)
            divs.append(div9)
            divs.append(div10)



            review_box.append(divs)
            let name_family2 = all_order[re_data].name_family
            let money2 = all_order[re_data].money
            let phone2 = all_order[re_data].phone
            let mahsol2 = all_order[re_data].mahsol
            let Receive2 = all_order[re_data].Receive
            let tk_code2 = all_order[re_data].tk_code
            let address2 = all_order[re_data].address
            let poorix_card2 = all_order[re_data].address
            let ID_d = all_order[re_data].id
            accept_but.addEventListener("click", function (event) {
                event.preventDefault()
                divs.remove()
                notif_p.textContent = "سفارش تایید شد"
                notif_p.style.color = "rgba(30, 255, 0, 1)"
                notification.style.display = "flex"
                setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 2000)
                fetch(`https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products/${ID_d}`, {
                    method: "DELETE",
                })
                    .then((res) => res.json())

                fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name_family: name_family2,
                        money: money2,
                        phone: phone2,
                        mahsol: mahsol2,
                        Receive: Receive2,
                        tk_code: tk_code2,
                        address: address2,
                        poorix_card: poorix_card2,
                        agree: "تایید شده",
                    }),
                })
            }
            )

            not_accept_but.addEventListener("click", function (event) {
                event.preventDefault()
                divs.remove()
                notif_p.textContent = "سفارش رد شد"
                notif_p.style.color = "rgba(255, 0, 0, 1)"
                notification.style.display = "flex"
                setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 2000)
                fetch(`https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products/${ID_d}`, {
                    method: "DELETE",
                })
                    .then((res) => res.json())

                fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name_family: name_family2,
                        money: money2,
                        phone: phone2,
                        mahsol: mahsol2,
                        Receive: Receive2,
                        tk_code: tk_code2,
                        address: address2,
                        poorix_card: poorix_card2,
                        agree: "رد شده",
                    }),
                })
            }
            )
        }
        else if (all_order[re_data].agree === "رد شده") {
            const divs2 = document.createElement("div")
            divs2.setAttribute("class", "divs_js")
            const div12 = document.createElement("div")
            const div22 = document.createElement("div")
            const div32 = document.createElement("div")
            const div42 = document.createElement("div")
            const div52 = document.createElement("div")
            const div62 = document.createElement("div")
            const div72 = document.createElement("div")
            const div82 = document.createElement("div")
            const div92 = document.createElement("div")
            const div102 = document.createElement("div")

            const sp12 = document.createElement("span")
            const sp32 = document.createElement("span")
            const sp42 = document.createElement("span")
            const sp52 = document.createElement("span")
            const sp62 = document.createElement("span")
            const sp72 = document.createElement("span")
            const sp82 = document.createElement("span")
            const sp92 = document.createElement("span")
            const sp102 = document.createElement("span")
            const sp112 = document.createElement("span")
            const sp122 = document.createElement("span")
            const sp132 = document.createElement("span")
            const sp142 = document.createElement("span")
            const sp152 = document.createElement("span")
            const sp162 = document.createElement("span")
            const sp172 = document.createElement("span")
            const sp182 = document.createElement("span")

            const accept_but2 = document.createElement("button")
            accept_but2.append("✔")
            accept_but2.style.width = "100px"
            accept_but2.style.backgroundColor = "green"
            accept_but2.style.marginRight = "10px"
            accept_but2.style.borderRadius = "10px"
            const not_accept_but2 = document.createElement("button")
            not_accept_but2.append("❌")
            not_accept_but2.style.width = "100px"
            not_accept_but2.style.backgroundColor = "red"
            not_accept_but2.style.borderRadius = "10px"

            sp12.textContent = "نام و نام خانوادگی "
            const sp22 = document.createElement("span")
            sp22.textContent = all_order[re_data].name_family
            div12.append(sp12, " : ", sp22)

            sp32.textContent = "شماره تلفن"
            sp42.style.color = "blue"
            sp42.textContent = all_order[re_data].phone
            div22.append(sp32, " : ", sp42)

            sp52.textContent = "نام محصول"
            sp62.textContent = all_order[re_data].mahsol
            div32.append(sp52, " : ", sp62)

            sp72.textContent = "قیمت"
            sp82.style.color = "green"
            sp82.textContent = all_order[re_data].money
            div42.append(sp72, " : ", sp82)

            sp92.textContent = "محل تحویل"
            sp102.textContent = all_order[re_data].Receive
            div52.append(sp92, " : ", sp102)

            sp112.textContent = "تخفیف"
            sp122.textContent = all_order[re_data].tk_code
            div62.append(sp112, " : ", sp122)


            sp132.textContent = "آدرس"
            sp142.textContent = all_order[re_data].address
            div72.append(sp132, " : ", sp142)

            sp152.textContent = "پوریکس کارت"
            sp162.textContent = all_order[re_data].poorix_card
            div82.append(sp152, " : ", sp162)

            sp172.textContent = "وضعیت"
            sp182.style.color = "red"
            sp182.textContent = all_order[re_data].agree
            div92.append(sp172, " : ", sp182)



            divs2.append(div12)
            divs2.append(div22)
            divs2.append(div32)
            divs2.append(div42)
            divs2.append(div52)
            if (all_order[re_data].tk_code != "") {
                divs2.append(div62)
            }
            if (all_order[re_data].address != "") {
                divs2.append(div72)
            }
            divs2.append(div82)
            divs2.append(div92)
            divs2.append(div102)



            review_box_un.append(divs2)
            let name_family22 = all_order[re_data].name_family
            let money22 = all_order[re_data].money
            let phone22 = all_order[re_data].phone
            let mahsol22 = all_order[re_data].mahsol
            let Receive22 = all_order[re_data].Receive
            let tk_code22 = all_order[re_data].tk_code
            let address22 = all_order[re_data].address
            let poorix_card22 = all_order[re_data].address
            let ID_d2 = all_order[re_data].id
            accept_but2.addEventListener("click", function (event) {
                event.preventDefault()
                divs2.remove()
                notif_p.textContent = "سفارش تایید شد"
                notif_p.style.color = "rgba(30, 255, 0, 1)"
                notification.style.display = "flex"
                setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 2000)
                fetch(`https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products/${ID_d}`, {
                    method: "DELETE",
                })
                    .then((res) => res.json())

                fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name_family: name_family22,
                        money: money22,
                        phone: phone22,
                        mahsol: mahsol22,
                        Receive: Receive22,
                        tk_code: tk_code22,
                        address: address22,
                        poorix_card: poorix_card22,
                        agree: "تایید شده",
                    }),
                })
            }
            )

            not_accept_but2.addEventListener("click", function (event) {
                event.preventDefault()
                divs2.remove()
                notif_p.textContent = "سفارش رد شد"
                notif_p.style.color = "rgba(255, 0, 0, 1)"
                notification.style.display = "flex"
                setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 2000)
                fetch(`https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products/${ID_d}`, {
                    method: "DELETE",
                })
                    .then((res) => res.json())

                fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/products", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name_family: name_family2,
                        money: money22,
                        phone: phone22,
                        mahsol: mahsol22,
                        Receive: Receive22,
                        tk_code: tk_code22,
                        address: address22,
                        poorix_card: poorix_card22,
                        agree: "رد شده",
                    }),
                })
            }
            )
        }
        else if (all_order[re_data].agree === "تایید شده") {
            const divs3 = document.createElement("div")
            divs3.setAttribute("class", "divs_js")
            const div13 = document.createElement("div")
            const div23 = document.createElement("div")
            const div33 = document.createElement("div")
            const div43 = document.createElement("div")
            const div53 = document.createElement("div")
            const div63 = document.createElement("div")
            const div73 = document.createElement("div")
            const div83 = document.createElement("div")
            const div93 = document.createElement("div")
            const div103 = document.createElement("div")

            const sp13 = document.createElement("span")
            const sp33 = document.createElement("span")
            const sp43 = document.createElement("span")
            const sp53 = document.createElement("span")
            const sp63 = document.createElement("span")
            const sp73 = document.createElement("span")
            const sp83 = document.createElement("span")
            const sp93 = document.createElement("span")
            const sp103 = document.createElement("span")
            const sp113 = document.createElement("span")
            const sp123 = document.createElement("span")
            const sp133 = document.createElement("span")
            const sp143 = document.createElement("span")
            const sp153 = document.createElement("span")
            const sp163 = document.createElement("span")
            const sp173 = document.createElement("span")
            const sp183 = document.createElement("span")


            sp13.textContent = "نام و نام خانوادگی "
            const sp23 = document.createElement("span")
            sp23.textContent = all_order[re_data].name_family
            div13.append(sp13, " : ", sp23)

            sp33.textContent = "شماره تلفن"
            sp43.style.color = "blue"
            sp43.textContent = all_order[re_data].phone
            div23.append(sp33, " : ", sp43)

            sp53.textContent = "نام محصول"
            sp63.textContent = all_order[re_data].mahsol
            div33.append(sp53, " : ", sp63)

            sp73.textContent = "قیمت"
            sp83.style.color = "green"
            sp83.textContent = all_order[re_data].money
            div43.append(sp73, " : ", sp83)

            sp93.textContent = "محل تحویل"
            sp103.textContent = all_order[re_data].Receive
            div53.append(sp93, " : ", sp103)

            sp113.textContent = "تخفیف"
            sp123.textContent = all_order[re_data].tk_code
            div63.append(sp113, " : ", sp123)


            sp133.textContent = "آدرس"
            sp143.textContent = all_order[re_data].address
            div73.append(sp133, " : ", sp143)

            sp153.textContent = "پوریکس کارت"
            sp163.textContent = all_order[re_data].poorix_card
            div83.append(sp153, " : ", sp163)

            sp173.textContent = "وضعیت"
            sp183.style.color = "rgba(60, 255, 0, 1)"
            sp183.textContent = all_order[re_data].agree
            div93.append(sp173, " : ", sp183)



            divs3.append(div13)
            divs3.append(div23)
            divs3.append(div33)
            divs3.append(div43)
            divs3.append(div53)
            if (all_order[re_data].tk_code != "") {
                divs3.append(div63)
            }
            if (all_order[re_data].address != "") {
                divs3.append(div73)
            }
            divs3.append(div83)
            divs3.append(div93)
            divs3.append(div103)



            review_box_ac.append(divs3)
        }
        num_o_order_sp.textContent = notif_order
    }
    for (hr in all_offer_data_call) {
        const svgNSo = "http://www.w3.org/2000/svg";
        const svgo = document.createElementNS(svgNSo, "svg");
        svgo.setAttribute("width", "44");
        svgo.setAttribute("height", "44");
        svgo.setAttribute("viewBox", "0 0 24 24");
        const path1o = document.createElementNS(svgNSo, "path");
        path1o.setAttribute("fill", "currentColor");
        path1o.setAttribute("d", "M19 4h-3.5l-1-1h-5l-1 1H5v2h14M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6z");
        svgo.appendChild(path1o)
        svgo.style.color = "red"
        const offer_box = document.createElement("div")
        const offer_p = document.createElement("span")
        offer_p.textContent = all_offer_data_call[hr].tk_p
        offer_box.append(svgo)
        offer_box.append(offer_p)
        offer_box.append(all_offer_data_call[hr].offer_code)
        offer_box.setAttribute("class", "offer_box_js")
        tk_codes.append(offer_box)
        let ID_offer = all_offer_data_call[hr].id
        svgo.addEventListener("click", function () {
            notif_p.textContent = "کد تخفیف  حذف شد"
            notif_p.style.color = "rgba(255, 0, 0, 1)"
            notification.style.display = "flex"
            offer_box.remove()
            setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 2000)
            fetch(`https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/offer/${ID_offer}`, {
                method: "DELETE",
            })

        })
    }
}



function get_ticket() {
    for (tickets in all_ticket) {
        if (all_ticket[tickets].Admin_Answer === "❌") {
            notif_ticket++
            const tiket_box = document.createElement("div")
            tiket_box.setAttribute("class", "support_answerbox")
            const name_family_box = document.createElement("div")
            name_family_box.style.display = "flex"
            name_family_box.setAttribute("class", "name_family_box")
            const name_box = document.createElement("p")
            const ricived_name = document.createElement("b")
            name_box.textContent = " نام :"
            ricived_name.textContent = all_ticket[tickets].name
            ricived_name.style.marginLeft = "20px"
            ricived_name.style.color = "rgba(0, 18, 175, 1)"
            const family_box = document.createElement("p")
            const ricived_family = document.createElement("b")
            ricived_family.textContent = all_ticket[tickets].last_name
            ricived_family.style.color = "rgba(0, 18, 175, 1)"
            family_box.textContent = " نام خانوادگی :"

            const phone_box = document.createElement("div")
            phone_box.setAttribute("class", "name_family_box")
            const phone_p = document.createElement("p")
            const ricived_phone = document.createElement("b")
            ricived_phone.textContent = all_ticket[tickets].phone
            ricived_phone.style.color = "rgba(0, 18, 175, 1)"
            phone_box.textContent = " شماره تلفن :"

            const discription_box = document.createElement("div")
            discription_box.setAttribute("class", "name_family_box")
            const discription = document.createElement("p")
            const ricived_discript = document.createElement("b")
            ricived_discript.textContent = all_ticket[tickets].discription
            ricived_discript.style.color = "rgba(51, 51, 51, 1)"
            discription.textContent = "توضیحات :"

            const admin_answer = document.createElement("input")
            admin_answer.style.width = "100%"
            admin_answer.style.backgroundColor = "rgba(245, 245, 245, 1)"

            const buttons_box = document.createElement("div")
            const send_answer = document.createElement("button")
            send_answer.textContent = "✔"
            send_answer.style.backgroundColor = "rgba(94, 133, 33, 1)"
            send_answer.style.width = "100px"
            send_answer.style.padding = "7px"
            send_answer.style.borderRadius = "8px"
            send_answer.style.marginTop = "10px"
            send_answer.style.color = "#ffffff"


            discription_box.append(discription)
            discription_box.append(ricived_discript)
            phone_box.append(phone_p)
            phone_box.append(ricived_phone)
            name_family_box.append(name_box)
            name_family_box.append(ricived_name)
            name_family_box.append(family_box)
            name_family_box.append(ricived_family)
            tiket_box.append(name_family_box)
            tiket_box.append(phone_box)
            tiket_box.append(discription_box)
            tiket_box.append(admin_answer)
            tiket_box.append(send_answer)
            support_carousel.append(tiket_box)

            let tiket_id = all_ticket[tickets].id
            send_answer.addEventListener("click", function () {

                num_o_ticket_sp.textContent = notif_ticket - 1
                fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/ticket", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name: all_ticket[tickets].name,
                        last_name: all_ticket[tickets].last_name,
                        phone: all_ticket[tickets].phone,
                        discription: all_ticket[tickets].discription,
                        Admin_Answer: admin_answer.value
                    }),
                })
                fetch(`https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/ticket/${tiket_id}`, {
                    method: "DELETE",
                })
                tiket_box.remove()
            })
        }
        num_o_ticket_sp.textContent = notif_ticket
    }

    if (all_ticket.length === 0) {
        const dont_exist = document.createElement("h2")
        dont_exist.textContent = "هیچ تیکتی موجود نمیباشد"
        dont_exist.style.backgroundColor = "rgba(255, 101, 101, 1)"
        dont_exist.style.width = "50%"
        dont_exist.style.display = "flex"
        dont_exist.style.justifyContent = "center"
        dont_exist.style.paddingTop = "40px"
        dont_exist.style.paddingBottom = "40px"
        support_carousel.append(dont_exist)
    }
}



setTimeout(get_ticket, 3000)
setTimeout(s, 3000)
setTimeout(get_product, 3000)
setTimeout(get_users, 3000)


row1.addEventListener("click", function () {
    row2.style.color = "#ffffff"
    row2.style.backgroundColor = "rgb(39, 39, 39)"
    row1.style.color = "rgb(39, 39, 39)"
    row1.style.backgroundColor = "aliceblue"
    row3.style.color = "#ffffff"
    row3.style.backgroundColor = "rgb(39, 39, 39)"
    row4.style.color = "#ffffff"
    row4.style.backgroundColor = "rgb(39, 39, 39)"
    row5.style.color = "#ffffff"
    row5.style.backgroundColor = "rgb(39, 39, 39)"
    row6.style.color = "#ffffff"
    row6.style.backgroundColor = "rgb(39, 39, 39)"

    row1_box.style.display = "block"
    row2_box.style.display = "none"
    row3_box.style.display = "none"
    row4_box.style.display = "none"
    row5_box.style.display = "none"
    row6_box.style.display = "none"
})

row2.addEventListener("click", function () {
    row1.style.color = "#ffffff"
    row1.style.backgroundColor = "rgb(39, 39, 39)"
    row2.style.color = "rgb(39, 39, 39)"
    row2.style.backgroundColor = "aliceblue"
    row3.style.color = "#ffffff"
    row3.style.backgroundColor = "rgb(39, 39, 39)"
    row4.style.color = "#ffffff"
    row4.style.backgroundColor = "rgb(39, 39, 39)"
    row5.style.color = "#ffffff"
    row5.style.backgroundColor = "rgb(39, 39, 39)"
    row6.style.color = "#ffffff"
    row6.style.backgroundColor = "rgb(39, 39, 39)"

    row1_box.style.display = "none"
    row2_box.style.display = "block"
    row3_box.style.display = "none"
    row4_box.style.display = "none"
    row5_box.style.display = "none"
    row6_box.style.display = "none"
})

row3.addEventListener("click", function () {
    row1.style.color = "#ffffff"
    row1.style.backgroundColor = "rgb(39, 39, 39)"
    row3.style.color = "rgb(39, 39, 39)"
    row3.style.backgroundColor = "aliceblue"
    row2.style.color = "#ffffff"
    row2.style.backgroundColor = "rgb(39, 39, 39)"
    row4.style.color = "#ffffff"
    row4.style.backgroundColor = "rgb(39, 39, 39)"
    row5.style.color = "#ffffff"
    row5.style.backgroundColor = "rgb(39, 39, 39)"
    row6.style.color = "#ffffff"
    row6.style.backgroundColor = "rgb(39, 39, 39)"

    row1_box.style.display = "none"
    row2_box.style.display = "none"
    row3_box.style.display = "block"
    row4_box.style.display = "none"
    row5_box.style.display = "none"
    row6_box.style.display = "none"
})

row4.addEventListener("click", function () {
    row1.style.color = "#ffffff"
    row1.style.backgroundColor = "rgb(39, 39, 39)"
    row4.style.color = "rgb(39, 39, 39)"
    row4.style.backgroundColor = "aliceblue"
    row3.style.color = "#ffffff"
    row3.style.backgroundColor = "rgb(39, 39, 39)"
    row2.style.color = "#ffffff"
    row2.style.backgroundColor = "rgb(39, 39, 39)"
    row5.style.color = "#ffffff"
    row5.style.backgroundColor = "rgb(39, 39, 39)"
    row6.style.color = "#ffffff"
    row6.style.backgroundColor = "rgb(39, 39, 39)"

    row1_box.style.display = "none"
    row2_box.style.display = "none"
    row3_box.style.display = "none"
    row4_box.style.display = "block"
    row5_box.style.display = "none"
    row6_box.style.display = "none"

})

row5.addEventListener("click", function () {
    row1.style.color = "#ffffff"
    row1.style.backgroundColor = "rgb(39, 39, 39)"
    row5.style.color = "rgb(39, 39, 39)"
    row5.style.backgroundColor = "aliceblue"
    row3.style.color = "#ffffff"
    row3.style.backgroundColor = "rgb(39, 39, 39)"
    row4.style.color = "#ffffff"
    row4.style.backgroundColor = "rgb(39, 39, 39)"
    row2.style.color = "#ffffff"
    row2.style.backgroundColor = "rgb(39, 39, 39)"
    row6.style.color = "#ffffff"
    row6.style.backgroundColor = "rgb(39, 39, 39)"

    row1_box.style.display = "none"
    row2_box.style.display = "none"
    row3_box.style.display = "none"
    row4_box.style.display = "none"
    row5_box.style.display = "block"
    row6_box.style.display = "none"

})

row6.addEventListener("click", function () {
    row1.style.color = "#ffffff"
    row1.style.backgroundColor = "rgb(39, 39, 39)"
    row3.style.color = "#ffffff"
    row3.style.backgroundColor = "rgb(39, 39, 39)"
    row4.style.color = "#ffffff"
    row4.style.backgroundColor = "rgb(39, 39, 39)"
    row2.style.color = "#ffffff"
    row2.style.backgroundColor = "rgb(39, 39, 39)"
    row5.style.color = "#ffffff"
    row5.style.backgroundColor = "rgb(39, 39, 39)"
    row6.style.color = "rgb(39, 39, 39)"
    row6.style.backgroundColor = "aliceblue"

    row1_box.style.display = "none"
    row2_box.style.display = "none"
    row3_box.style.display = "none"
    row4_box.style.display = "none"
    row5_box.style.display = "none"
    row6_box.style.display = "block"

})


but1_review.addEventListener("click", function (event) {
    event.preventDefault()
    order_boxes.style.display = "none"
    review_box.style.display = "block"
})

but2_review.addEventListener("click", function (event) {
    event.preventDefault()
    order_boxes.style.display = "none"
    review_box_ac.style.display = "block"
})

but3_review.addEventListener("click", function (event) {
    event.preventDefault()
    order_boxes.style.display = "none"
    review_box_un.style.display = "block"
})


back.addEventListener("click", function (event) {
    event.preventDefault()
    order_boxes.style.display = "flex"
    review_box.style.display = "none"
})

back2.addEventListener("click", function (event) {
    event.preventDefault()
    order_boxes.style.display = "flex"
    review_box_ac.style.display = "none"
})

back3.addEventListener("click", function (event) {
    event.preventDefault()
    order_boxes.style.display = "flex"
    review_box_un.style.display = "none"
})


charecters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "t", "x", "y", "z", "v", "u", "w"]

let code_pass = ""

random_btn.addEventListener("click", function (event) {
    event.preventDefault()
    for (let hg = 0; hg <= 4; hg++) {
        let random_code = Math.floor(Math.random() * 20)
        code_pass += charecters[random_code]
    }
    for (let hb = 0; hb <= 1; hb++) {
        code_pass += Math.floor(Math.random() * 10)
    }
    code_off.textContent = code_pass
    code_pass = ""
})

sub_mit.addEventListener("click", function (event) {
    if (offer_inp.value.length > 0 && code_off.textContent != "کد تخفیف") {
        notif_p.textContent = "کد تخفیف ثبت شد"
        notification.style.display = "flex"
        setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 2000)
        fetch("https://68ed2ee7eff9ad3b1404d776.mockapi.io/api/v1/offer", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                offer_code: code_off.textContent,
                tk_p: offer_inp.value + " تومان "
            }),
        })
        code_off.textContent = "کد تخفیف"
        offer_inp.value = ""
    } else {
        notif_p.textContent = "کد تخفیف ثبت نشد"
        notif_p.style.color = "rgba(255, 0, 0, 1)"
        notification.style.display = "flex"
        setTimeout(function () { notification.style.display = "none", notif_p.style.color = "rgba(255, 255, 255, 1)" }, 2000)
    }
})