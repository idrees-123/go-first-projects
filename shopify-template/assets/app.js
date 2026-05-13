const navToggle = document.querySelector(".nav-toggle");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-qty-plus], [data-qty-minus]").forEach((button) => {
  button.addEventListener("click", () => {
    const row = button.closest(".quantity-row");
    const input = row ? row.querySelector("input") : null;

    if (!input) {
      return;
    }

    const currentValue = Number.parseInt(input.value, 10) || 1;
    const nextValue = button.hasAttribute("data-qty-plus")
      ? currentValue + 1
      : Math.max(1, currentValue - 1);

    input.value = String(nextValue);
  });
});

document.querySelectorAll(".swatches button").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.closest(".swatches");
    group?.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});
