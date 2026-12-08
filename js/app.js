(() => {
  const modal = document.getElementById("receipt-modal");
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }
  function closeReceipt() {
    modal.hidden = true;
  }
  function openReceipt() {
    modal.hidden = false;
    modal.querySelector(".close-modal").focus();
  }

  document.querySelectorAll('[data-action="done"]').forEach(button => {
    button.addEventListener("click", () => showToast("Payment completed successfully."));
  });
  document.querySelector('[data-action="receipt"]').addEventListener("click", openReceipt);
  modal.querySelectorAll(".close-modal,.close-receipt").forEach(button => {
    button.addEventListener("click", closeReceipt);
  });
  modal.addEventListener("click", event => {
    if (event.target === modal) closeReceipt();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeReceipt();
  });
})();
