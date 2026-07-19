alert("product-details.js اجرا شد");
let products = JSON.parse(localStorage.getItem("products")) || [];

let id = localStorage.getItem("selectedProduct");

let product = products.find(p => p.id == id);

if (!product) {
    alert("محصول پیدا نشد");
} else {

    document.getElementById("detailImage").src = product.image;
    document.getElementById("detailName").textContent = product.name;
    document.getElementById("detailPrice").textContent =
        product.price.toLocaleString() + " تومان";
    document.getElementById("detailStock").textContent =
        "موجودی: " + product.stock;

    let quantityInput = document.getElementById("quantity");
    quantityInput.max = product.stock;

    document.getElementById("buyBtn").onclick = function () {

        let quantity = Number(quantityInput.value);

        if (quantity < 1) {
            alert("حداقل تعداد ۱ است.");
            return;
        }

        if (quantity > product.stock) {
            alert("فقط " + product.stock + " عدد موجود است.");
            return;
        }

        addToCart(
            product.id,
            product.name,
            product.price,
            product.image,
            quantity
        );
    };
}