    let total = 0;
function addToCart(item, price) {
    let cart = document.getElementById("cartItems");
    let div = document.createElement("div");
    div.innerText = item + " - ₹" + price;
    cart.appendChild(div);

    total += price;
    document.getElementById("total").innerText = total;
}

function placeOrder() {
    if (total === 0) {
        alert("Cart is empty!");
    } else {
        alert("✅ Order Placed Successfully!");
        document.getElementById("cartItems").innerHTML = "";
        total = 0;
        document.getElementById("total").innerText = total;
    }
}

/* FILTER */
function filterCategory(category) {
    let items = document.getElementsByClassName("product");
    for (let item of items) {
        if (category === "all" || item.classList.contains(category)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    }
}

/* SEARCH */
function searchFood() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let items = document.getElementsByClassName("product");

    for (let item of items) {
        let name = item.innerText.toLowerCase();
        item.style.display = name.includes(input) ? "block" : "none";
    }
}
function placeOrder() {
    if (total === 0) {
        alert("Cart is empty!");
    } else {
        document.getElementById("popup").style.display = "flex";
        document.getElementById("cartItems").innerHTML = "";
        total = 0;
        document.getElementById("total").innerText = total;
    }
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

