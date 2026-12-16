document.addEventListener("DOMContentLoaded", () => {
    const cart = [];

    const cartBadgeEl = document.getElementById("cartCountBadge");
    const cartItemsListEl = document.getElementById("cartItemsList");
    const cartTotalEl = document.getElementById("cartTotalAmount");
    const clearCartBtn = document.getElementById("clearCartBtn");
    const toastEl = document.getElementById("cartToast");
    const toastBodyEl = document.getElementById("cartToastBody");

    // Show confirmation toast when an item is added or cleared
    const showToast = (message) => {
        if (!toastEl || !toastBodyEl || typeof bootstrap === "undefined") {
            return;
        }
        toastBodyEl.textContent = message;
        const toastInstance = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 });
        toastInstance.show();
    };

    // Render cart badge count, modal item list, and total price
    const updateCartUI = () => {
        const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        if (cartBadgeEl) {
            cartBadgeEl.textContent = String(totalCount);
        }

        if (cartTotalEl) {
            cartTotalEl.textContent = `RM ${totalPrice.toFixed(2)}`;
        }

        if (!cartItemsListEl) {
            return;
        }

        cartItemsListEl.innerHTML = "";

        if (cart.length === 0) {
            const emptyLi = document.createElement("li");
            emptyLi.className = "list-group-item text-secondary text-center";
            emptyLi.textContent = "Your cart is currently empty.";
            cartItemsListEl.appendChild(emptyLi);
            return;
        }

        cart.forEach((item) => {
            const li = document.createElement("li");
            li.className = "list-group-item d-flex justify-content-between align-items-center";

            const leftSpan = document.createElement("span");
            leftSpan.textContent = `${item.name} × ${item.qty}`;

            const rightSpan = document.createElement("span");
            rightSpan.className = "fw-semibold";
            rightSpan.textContent = `RM ${(item.price * item.qty).toFixed(2)}`;

            li.appendChild(leftSpan);
            li.appendChild(rightSpan);
            cartItemsListEl.appendChild(li);
        });
    };

    // Handle "Add to Cart" button clicks
    document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const name = button.getAttribute("data-name") || "Item";
            const price = Number(button.getAttribute("data-price")) || 0;

            const existing = cart.find((item) => item.name === name);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            updateCartUI();
            showToast(`${name} added to cart.`);
        });
    });

    // Handle clearing the cart from the modal
    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", () => {
            cart.length = 0;
            updateCartUI();
            showToast("Cart cleared.");
        });
    }

    // Update active nav link when clicked and close mobile menu
    const navCollapseEl = document.getElementById("menu");
    const navLinks = document.querySelectorAll(".site-navbar .nav-link");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.forEach((item) => item.classList.remove("active"));
            link.classList.add("active");

            if (navCollapseEl && navCollapseEl.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
                bsCollapse.hide();
            }
        });
    });

    // Contact form validation
    const contactForm = document.getElementById("contactForm");
    const contactSuccess = document.getElementById("contactSuccess");
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!contactForm.checkValidity()) {
                event.stopPropagation();
                if (contactSuccess) {
                    contactSuccess.classList.add("d-none");
                }
            } else if (contactSuccess) {
                contactSuccess.classList.remove("d-none");
            }
            contactForm.classList.add("was-validated");
        });
    }
});
