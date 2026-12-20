function calculateTotal() {
  let price = Number(document.getElementById("price").value);
  let quantity = Number(document.getElementById("quantity").value);
  let total = price * quantity;
  document.getElementById("total").textContent =
    "$" + total.toFixed(2);
}

function showHours() {
  document.getElementById("hours").textContent =
    "Our bakery is open 24 hours!";
}
