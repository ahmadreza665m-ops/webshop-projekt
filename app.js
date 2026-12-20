const API_URL = "https://dummyjson.com/products";

const productsEl = document.getElementById("products");
const categoryEl = document.getElementById("category");
const sortEl = document.getElementById("sort");
const cartEl = document.getElementById("cart");
const totalEl = document.getElementById("total");
const statusEl = document.getElementById("status");
const orderEl = document.getElementById("order");

let products = [];
let cart = [];

const loadproducts = async () => {
  try {
    const respons = await fetch(API_URL);
    if (!respons.ok) throw new Error("kunde inte hämta");
    const data = await respons.json();

    products = data.products
    renderProducts(products)
    showcategories()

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

