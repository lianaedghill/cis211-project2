function calculateTotal() {
  let price = Number(document.getElementById("price").value);
  let quantity = Number(document.getElementById("quantity").value);
  let total = price * quantity;
  document.getElementById("total").textContent =
    "$" + total.toFixed(2);
}

function searchProducts() {
  let search = document.getElementById("search").value.toLowerCase();
  let products = document.querySelectorAll(".cards li");

  for (let product of products) {
    if (product.textContent.toLowerCase().includes(search)) {
      product.style.display = "";
    } else {
      product.style.display = "none";
    }
  }
}
