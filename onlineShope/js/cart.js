let cart = JSON.parse(localStorage.getItem("cart")) || [];

let products = JSON.parse(localStorage.getItem("products")) || [];

let cartItems=document.getElementById("cartItems");

let total=document.getElementById("total");


function showCart(){


cartItems.innerHTML="";


let totalPrice=0;


cart.forEach((item,index)=>{


let price=item.price*item.quantity;


totalPrice+=price;



cartItems.innerHTML += `

<div class="cart-item">


<img src="${item.image}">


<div>

<h3>${item.name}</h3>


<p>
قیمت:
${item.price.toLocaleString()} تومان
</p>


<p>
تعداد:
<button onclick="changeQuantity(${index},-1)">-</button>

${item.quantity}

<button onclick="changeQuantity(${index},1)">+</button>
</p>


<button onclick="removeItem(${index})">
حذف
</button>


</div>


</div>

`;


});


total.innerHTML=
"قیمت نهایی: "+
totalPrice.toLocaleString()
+" تومان";


}



function changeQuantity(index,value){

    let item = cart[index];


    if(item.quantity + value <= 0){

        removeItem(index);
        return;

    }


    let product = products.find(p => p.id == item.id);


    if(!product){

        alert("محصول پیدا نشد");
        return;

    }


    if(item.quantity + value <= product.stock){

        item.quantity += value;

    } else {

        alert("بیشتر از موجودی انبار نمی‌توانید انتخاب کنید");

    }


    saveCart();

}



function removeItem(index){


cart.splice(index,1);


saveCart();


}



function saveCart(){

localStorage.setItem("cart",JSON.stringify(cart));

showCart();

}



showCart();