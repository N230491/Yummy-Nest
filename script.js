let products = [
    {Product: "Ariselu", Price: 80},
    {Product: "Murukulu", Price: 90},
    {Product: "Avakaya", Price:80},
    {Product: "Chicken pickle", Price: 160},
    {Product: "Motichoor Ladoo", Price: 100},
    {Product: "Mysore pak", Price: 100},
    {Product: "Lemonrice", Price: 60},
    {Product: "Biryani", Price: 200},
    {Product: "Guttivankaya curry", Price: 50},
    {Product: "Fish curry", Price: 100},
    {Product: "Chekkalu", Price: 80},
    {Product: "Full Meals", Price: 150}
];

let container = document.getElementById("product-container");

products.forEach(function(item) {
    container.innerHTML += `
        <div class="product-card">
            <h3>${item.Product}</h3>
            <p>Price: ₹${item.Price}</p>
        </div>
    `;
});


let cartCount = 0;
let total = 0;



function addToCart() {

    let selected = document.querySelectorAll(".select:checked");

    let cartCount = 0;
    let total = 0;

    selected.forEach(function(item) {

        let row = item.closest("tr");

        let quantity = Number(row.querySelector(".qty").value);
        let price = Number(row.querySelector(".price").textContent);

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Enter a valid quantity!");
            return;
        }

        cartCount += quantity;
        total += price * quantity;
    });

    document.getElementById("cart-count").innerHTML =
        "Cart (" + cartCount + ")";

    document.getElementById("cart-total").innerHTML =
        "Total Amount: ₹" + total;
}




document.querySelectorAll(".select, .qty").forEach(function(item) {
    item.addEventListener("change", addToCart);
});


document.getElementById("contact-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
    }
    else {
        alert("Thank you for contacting Yummy Nest!");
        this.reset();
    }
});
document.getElementById("year").textContent =
    new Date().getFullYear();

window.onscroll = function() {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }
};

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
