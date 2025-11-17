document.querySelectorAll('.quantity').forEach(input => {
    input.addEventListener('input', () => {
        const id = input.dataset.id;
        let qty = parseInt(input.value);
        if (isNaN(qty) || qty < 1) qty = 1;
        input.value = qty;
        updatePrice(id, qty);
    });
});
function updatePrice(id, qty) {
    const input = document.querySelector(`.quantity[data-id="${id}"]`);
    const priceElem = document.getElementById(`price-${id}`);

    const basePrice = parseFloat(input.dataset.basePrice);
    const total = basePrice * qty;

    priceElem.innerText = total.toFixed(2);
}
document.addEventListener("DOMContentLoaded", function() {
  const quantityInputs = document.querySelectorAll(".quantity");
  quantityInputs.forEach(input => {
    input.addEventListener("change", function() {
      const basePrice = parseFloat(this.dataset.basePrice);
      const id = this.dataset.id;
      const qty = parseInt(this.value);
      if (qty < 1) {
        this.value = 1;
        return;
      }
      const itemPrice = basePrice * qty;
      document.getElementById(`price-${id}`).textContent = itemPrice.toFixed(2);
      updateTotals();
    });
  });
  function updateTotals() {
    const priceSpans = document.querySelectorAll("[id^='price-']");
    let subtotal = 0;
    priceSpans.forEach(span => {
      subtotal += parseFloat(span.textContent);
    });
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("tax").textContent = tax.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
  }
});
