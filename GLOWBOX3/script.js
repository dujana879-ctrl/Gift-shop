let cart = [];

// إضافة للسلة
function addToCart(product) {
    cart.push(product);
    document.getElementById("cartCount").innerText = "🛒 السلة: " + cart.length;
}

// فلترة
function filter(category) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (category === "all") {
            card.style.display = "block";
        } else if (card.classList.contains(category)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// طلب
function order() {
    document.getElementById("done").innerText = "تم الطلب بنجاح 🎉";
}