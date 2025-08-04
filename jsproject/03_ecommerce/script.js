document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "mobile", price: 25000 },
    { id: 2, name: "laptop", price: 1000000 },
    { id: 3, name: "camera", price: 55000 },
    { id: 4, name: "pen", price: 2000 },
    { id: 5, name: "charger", price: 3000 },
  ];

  const cart = [];
  const productlist = document.getElementById("product-list");
  const cartitems = document.getElementById("cart-items");
  const emptycartmassage = document.getElementById("empty-cart");
  const Totalamount = document.getElementById("cart-total");
  const TotalPriceDisplay = document.getElementById("total-price");
  const checkoutbtn = document.getElementById("checkout-btn");

  products.forEach((product) => {
    const productdiv = document.createElement("div");
    productdiv.classList.add("product");
    productdiv.innerHTML = `
    <span>${product.name}-₹${product.price.toFixed(2)}</span>
    <button data-id="${product.id}">Add To Cart</button>`;

    productlist.appendChild(productdiv);
  });
  productlist.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const Productid = parseInt(e.target.getAttribute("data-id"));

      const product = products.find((p) => p.id === Productid);

      addtocart(product);
    }
  });
  function addtocart(product) {
    cart.push(product);
    rendorCart(cart);
  }

  function rendorCart() {
    cartitems.innerText = "";
    let totalprice = 0;
    if (cart.length > 0) {
      emptycartmassage.classList.add("hidden");
      Totalamount.classList.remove("hidden");
      cart.forEach((item, index) => {
        totalprice += item.price;
        const cartitem = document.createElement("div");
        cartitem.innerHTML = `${item.name}-₹${item.price}`;
        cartitems.appendChild(cartitem);
      });
    } else {
      emptycartmassage.classList.remove("hidden");
    }
  }
});
