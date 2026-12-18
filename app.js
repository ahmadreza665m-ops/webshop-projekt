const APIURL = 
https://jade-baklava-44f3fe.netlify.app/

const productsEl = document.getElementById("products")
const categoryEl = document.getElementById("category")
const sortEl = document.getElementById("sort")
const cartEl = document.getElementById("cart")
const totalEl = document.getElementById("total")
const statusEl = document.getElementById("status")
const orderEl = document.getElementById("order")


let products = []
let cart = []

const loadproducts = async () => {
    try { 
    const respons = await fetch (API_URL)
    if(!respons.ok) throw new Error ("kunde inte hämta")
        const data =  await respons.json()
        products = data.products
    

    } catch (error) {
        statusEl.textContent = error.message
    }
    
}


