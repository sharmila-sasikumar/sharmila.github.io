const searchInput = document.getElementById("search-home");
const products = document.getElementById("products-home").querySelectorAll(".products-box");

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();
  products.forEach(product => {
    const name = product.textContent.toLowerCase();
    product.style.display = name.includes(value) ? "block" : "none";
  });
});
