document.addEventListener("DOMContentLoaded", function () {
  const weightSelect = document.getElementById("selectedWeight");
  const qtyInput = document.getElementById("quantityInput");
  const priceDisplay = document.getElementById("productPrice");
  const decrementBtn = document.getElementById("decrementQty");
  const incrementBtn = document.getElementById("incrementQty");

  if (weightSelect && qtyInput && priceDisplay) {

    function updatePrice() {
      const basePrice = parseFloat(weightSelect.selectedOptions[0].dataset.price);
      const qty = parseInt(qtyInput.value) || 1;
      priceDisplay.innerText = `₹${(basePrice * qty).toFixed(2)}`;
    }

    weightSelect.addEventListener("change", updatePrice);
    qtyInput.addEventListener("input", updatePrice);

    if (decrementBtn) {
      decrementBtn.addEventListener("click", () => {
        let val = parseInt(qtyInput.value) || 1;
        if (val > 1) qtyInput.value = val - 1;
        updatePrice();
      });
    }

    if (incrementBtn) {
      incrementBtn.addEventListener("click", () => {
        let val = parseInt(qtyInput.value) || 1;
        qtyInput.value = val + 1;
        updatePrice();
      });
    }

    updatePrice();
  }
  const display = document.getElementById("selectedWeightDisplay");
  const list = document.getElementById("weightList");
  const realSelect = document.getElementById("selectedWeight");

  if (display && list && realSelect) {
    display.addEventListener("click", () => {
      list.classList.toggle("d-none");
    });

    list.querySelectorAll("li").forEach(item => {
      item.addEventListener("click", () => {
        const value = item.getAttribute("data-value");
        display.textContent = value;
        realSelect.value = value;
        list.classList.add("d-none");
      });
    });
  }

});
