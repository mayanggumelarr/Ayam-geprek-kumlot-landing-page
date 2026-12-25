const API_URL = "http://localhost:3000/api/products";
const menuList = document.querySelector("#menu .my-menu");

function createCard(product) {
  const card = document.createElement("article");

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;

  const title = document.createElement("h3");
  title.textContent = product.name;

  const description = document.createElement("p");
  description.textContent = product.description;

  const price = document.createElement("span");
  price.textContent = "Rp " + product.price.toLocaleString("id-ID", { minimumFractionDigits: 2 });

  card.append(img, title, description, price);
  return card;
}

async function loadProducts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Status " + response.status);
    const products = await response.json();
    menuList.replaceChildren(...products.map(createCard));
  } catch (error) {
    // Kalau API mati, kartu bawaan di HTML tetap tampil
    console.error("Gagal mengambil produk:", error);
  }
}

loadProducts();