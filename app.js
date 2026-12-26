const API_URL = "https://dummyjson.com/products";

const productsEl = document.getElementById("products");
const categoryEl = document.getElementById("category");
const sortEl = document.getElementById("sort");
const cartEl = document.getElementById("cart");
const totalEl = document.getElementById("total");
const statusEl = document.getElementById("status");
const orderEl = document.getElementById("order");

let products = [];
// Hämtar sparad kundvagn, omvandlar texten till en array.
// Om ingen sparad kundvagn finns, skapas en tom array.
let cart = JSON.parse(localStorage.getItem ("cart")|| [])

const loadproducts = async () => {
  try {
    const respons = await fetch(API_URL);
    if (!respons.ok) throw new Error("kunde inte hämta");
    const data = await respons.json();

    products = data.products
    renderProducts(products)
    showcategories()
    renderCart()

  } catch (error) {
    statusEl.textContent = error.message;
  }
};



const renderProducts = (list) => {
  let html = ""
  list.forEach(product => {
    html += `
    <div class = "product">
    <img src= "${product.thumbnail}" alt ="${product.title}">
    <p>${product.price} USD </p>
    <p>${product.title}</p>
    <button onclick="addToCart (${product.id})">
    Lägg i kundvagn </button>
    </div>`
  })
  productsEl.innerHTML = html
    
};
loadproducts()

const showcategories = () => {
  let categories = []

  products.forEach(product => {
    if (!categories.includes(product.category))
      categories.push(product.category)
    
  })

  categories.forEach(category => {
    categoryEl.innerHTML += `<option>${category}</option>`
  })
  

}


const updateProducts = () => {
  let list = [...products] 
  if (categoryEl.value !== "All") {
    list = list.filter(product => product.category === categoryEl.value)

  } if (sortEl.value === "low") {
    list.sort((a,b)=> a.price - b.price)
  }
  if (sortEl.value === "high") {
    list.sort((a,b)=> b.price - a.price)
  }
  if(sortEl.value === "az") {
    list.sort ((a,b)=> a.title.localeCompare(b.title))
  }
  if (sortEl.value === "za") {
    list.sort((a,b)=> b.title.localeCompare(a.title))
  }
  renderProducts(list)
    
}

const addToCart = (id) => {
  const existing = cart.find (item => item.id === id)
  if (existing) {
    existing.quantity ++
  } else {
    cart.push({id:id,quantity:1})
  }
  // Sparar kundvagnen under namnet "cart" i webbläsaren.
// JSON.stringify omvandlar arrayen till text så att den kan sparas.
  localStorage.setItem("cart", JSON.stringify(cart))
  renderCart()
}


const renderCart = () => {
  let html = ""
  let total = 0
  cart.forEach(item=> {
    const product = products.find(p=> p.id === item.id)
    html += `
    <div class = "cart-item">
    <img src = "${product.thumbnail}">
    <p>${product.title}</p>
    <p>${product.price}</p>
    <p>${item.quantity}</p>
    </div>
    `
    total += product.price * item.quantity
  })
   cartEl.innerHTML = html
   totalEl.textContent= `${total} USD`
  
}









categoryEl.addEventListener("change",updateProducts)
sortEl.addEventListener("change",updateProducts)
orderEl.addEventListener("click",()=>{
  if(cart.length === 0) {
    ("kundvagn är tom")
    return
  }
  alert ("Tack för din beställning")
  cart = []
  //Sparar den tomma kundvagnen så att produkterna inte kommer tillbaka när sidan uppdateras.
  // json.stringyfy används för att localstore kan spara bara text och inte array
  localStorage.setItem("cart",JSON.stringify(cart))
  renderCart()
  
})



