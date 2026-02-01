
const toggleBtn = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');
const phone_number = document.querySelector(".phone-number");
const close = document.querySelector("#close_search");
const number = phone_number.textContent
const copy = document.querySelector(".copy")
const exit = document.querySelector("#exit")
const li_exit = document.querySelector("#li_exit")
exit.style.color = "red"
exit.style.backgroundColor = "rgba(209, 206, 206, 1)"
const search_box = document.querySelector(".search_boxes")
const search = document.querySelector("#search")
const search_input = document.querySelector("#search_input")
const suggest = document.querySelector(".suggestion")

let product2 = []

function get_prod() {
    fetch("https://693eeba012c964ee6b6eb40d.mockapi.io/products", {
        method: "GET",
    })
        .then((res) => res.json())
        .then((data) => product2 = data);
}
get_prod()

// setTimeout(function () { console.log(product2) }, 3000)



function d() {
    search_box.style.animation = "search_right 1s ease alternate"
    setTimeout(function () { search_box.style.display = 'none', search_box.style.animation = "search_down 1s ease alternate" }, 900)
}


close.addEventListener("click", function () {
    search_box.style.animation = "search_right 1s ease alternate"
    setTimeout(function () { search_box.style.display = 'none', search_box.style.animation = "search_down 1s ease alternate" }, 900)
    setTimeout(function () { suggest.innerHTML = "", search_input.value = "", suggest.style.animation = "search_width 1s ease alternate-reverse" }, 1000)


})

search.addEventListener("click", () => {
    search_box.style.display = (search_box.style.display === 'flex') ? d() : 'flex';
})

toggleBtn.addEventListener('click', () => {
    menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
});

// بستن منو با کلیک بیرون از منو
document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggleBtn.contains(e.target)) {
        menu.style.display = 'none';
    }
});

function c() {
    copy.style.display = "none"
}

phone_number.addEventListener("click", function () {
    navigator.clipboard.writeText(number)
    copy.style.display = "block"
    setTimeout(c, 1500)
})

if (localStorage.getItem("user_token") === null) {
    li_exit.style.display = "none"
} else {
    li_exit.style.display = "block"
}

exit.addEventListener("click", function () {
    localStorage.removeItem("user_token")
})


search_input.addEventListener("input", function (event) {
    let boxes2 = 0
    const value = event.target.value.trim()
    console.log(value)
    suggest.innerHTML = ""
    const filtered = product2.filter(product => product.name.includes(value));
    filtered.forEach(item => {
        const link = item.link
        const li = document.createElement("p")
        const span = document.createElement("span")
        const boxes = document.createElement("div")
        boxes2 = suggest.getElementsByTagName("div").length
        boxes.setAttribute("class", "search_item")
        li.style.marginInline = "10px"
        li.textContent = item.name
        span.style.marginInline = "10px"
        span.textContent = item.price
        span.style.color = "rgba(0, 99, 21, 1)"
        span.style.marginBottom = "5px"


        boxes.addEventListener("click", () => { window.location = link })
        // console.log(boxes2)
        boxes.append(li)
        boxes.append(span)
        suggest.append(boxes)
    })
    console.log(boxes2)
    if (boxes2 != 0) {
        suggest.style.animation = "search_width 1s ease forwards"
    } else if (boxes2 === 0) {
        suggest.style.animation = "search_width 1s ease alternate-reverse"
    }

})