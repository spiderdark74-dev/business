const products = [
    {id:1, name:"Earbuds", price:30, category:"tech"},
    {id:2, name:"Phone Stand", price:20, category:"tech"},
    {id:3, name:"Hoodie Blanket", price:40, category:"home"},
    {id:4, name:"Necklace", price:25, category:"fashion"}
];

let cart = [];

// Load products
window.onload = () => renderProducts(products);

function renderProducts(list) {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = "";

    list.forEach(p => {
        grid.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>$${p.price}</p>
                <button onclick="addToCart(${p.id})">Add</button>
            </div>
        `;
    });
}

function filterProducts(category) {
    if (category === "all") return renderProducts(products);
    renderProducts(products.filter(p => p.category === category));
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

function updateCart() {
    document.getElementById("cartCount").innerText = cart.length;
}

function toggleCart() {
    const modal = document.getElementById("cartModal");
    modal.style.display = modal.style.display === "block" ? "none" : "block";
    renderCart();
}

function renderCart() {
    const container = document.getElementById("cartItems");
    container.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price;
        container.innerHTML += `<p>${item.name} - $${item.price}</p>`;
    });

    document.getElementById("cartTotal").innerText = total;
}

function checkout() {
    alert("Order placed!");
    cart = [];
    updateCart();
    renderCart();
}