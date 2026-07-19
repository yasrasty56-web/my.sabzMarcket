let products =
JSON.parse(localStorage.getItem("products")) || [];


let box = document.getElementById("productBox");


products.forEach((product,index)=>{


box.innerHTML += `

<div class="product-card">


<img src="${product.image}">


<h3>
${product.name}
</h3>


<p>
${product.price.toLocaleString()} تومان
</p>


<button onclick="addToCart('${product.name}',${product.price},'${product.image}')">

افزودن به سبد

</button>


</div>

`;

});