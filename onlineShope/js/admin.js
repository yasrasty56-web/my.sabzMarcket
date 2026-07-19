let products =
JSON.parse(localStorage.getItem("products")) || [];



function addProduct(){


let file =
document.getElementById("image").files[0];


let reader = new FileReader();



reader.onload=function(e){


let product={

id:Date.now(),

name:
document.getElementById("name").value,


price:
Number(document.getElementById("price").value),


image:
e.target.result,


stock:
Number(document.getElementById("stock").value),

popular:
document.getElementById("popular").checked,
};


products.push(product);


saveProducts();


alert("محصول اضافه شد");


showProducts();


}


reader.readAsDataURL(file);


}





function showProducts(){


let box =
document.getElementById("adminProducts");


box.innerHTML="";


products.forEach((product,index)=>{


box.innerHTML +=`

<div class="admin-card">


<img src="${product.image}">


<h3>
${product.name}
</h3>


<p>
${product.price.toLocaleString()} تومان
</p>


<p>
موجودی: ${product.stock}
</p>


<button onclick="editProduct(${index})">
✏️ ویرایش
</button>


<button onclick="deleteProduct(${index})">
🗑 حذف
</button>


</div>



`;


});


}




function deleteProduct(index){


products.splice(index,1);


saveProducts();


showProducts();


}





function saveProducts(){


localStorage.setItem(
"products",
JSON.stringify(products)
);


}



showProducts();

function editProduct(index){


let product = products[index];


let newName = prompt(
"نام جدید محصول:",
product.name
);


let newPrice = prompt(
"قیمت جدید:",
product.price
);


let newStock = prompt(
"تعداد موجودی جدید:",
product.stock
);

let newPopular = confirm(
"آیا این محصول در محصولات محبوب نمایش داده شود؟"
);

if(newName){

product.name = newName;

}


if(newPrice){

product.price = Number(newPrice);

}


if(newStock){

product.stock = Number(newStock);

}
product.popular = newPopular;


saveProducts();


showProducts();


alert("محصول ویرایش شد");


}