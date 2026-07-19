// محصولات
let products = JSON.parse(localStorage.getItem("products")) || [];

// سبد خرید
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// باکس‌ها
let popularBox = document.getElementById("popularProducts");
let allBox = document.getElementById("allProducts");

// نمایش تعداد سبد خرید
function updateCartCount() {

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    let cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerHTML = count;
    }

}

// افزودن به سبد خرید
function addToCart(id, name, price, image, quantity) {

    let product = products.find(p => p.id == id);

    if (!product) {
        alert("محصول پیدا نشد");
        return;
    }

    let found = cart.find(item => item.id == id);

   if (found) {

    if (found.quantity + quantity > product.stock) {
        alert("فقط " + product.stock + " عدد موجود است.");
        return;
    }

    found.quantity += quantity;

}
    else {

      cart.push({
    id: id,
    name: name,
    price: price,
    image: image,
    quantity: quantity
});
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert("محصول به سبد خرید اضافه شد.");
}



// نمایش محصولات
function showProducts() {

    if (!popularBox || !allBox) return;

    popularBox.innerHTML = "";
    allBox.innerHTML = "";

    products.forEach(product => {

        let card = `

        <div class="product-card">

            <img 
            src="${product.image}" 
            onclick="openProduct(${product.id})"
            style="cursor:pointer">

            <h3 onclick="openProduct(${product.id})"
            style="cursor:pointer">
            ${product.name}
            </h3>

            <p>${product.price.toLocaleString()} تومان</p>

           <button onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.image}', 1)">
    افزودن به سبد
</button>

        </div>

        `;

        allBox.innerHTML += card;

        if (product.popular) {
            popularBox.innerHTML += card;
        }

    });

}

showProducts();
updateCartCount();
function openProduct(id){

    localStorage.setItem("selectedProduct", id);

    window.location.href = "product.html";

}
