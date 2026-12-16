document.addEventListener("DOMContentLoaded", () => {
    // 1. Keep copyright year current automatically
    const yearEl = document.getElementById("footerYear");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // Helper to show a Bootstrap toast message
    const toastEl = document.getElementById("resortToast");
    const toastBodyEl = document.getElementById("resortToastBody");
    const showToast = (message) => {
        if (!toastEl || !toastBodyEl || typeof bootstrap === "undefined") {
            return;
        }
        toastBodyEl.textContent = message;
        const toastInstance = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3000 });
        toastInstance.show();
    };

    // 2. Close mobile collapse menu when a nav link is tapped
    const navCollapseEl = document.getElementById("mainNav");
    const navLinks = document.querySelectorAll(".site-navbar .nav-link");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (navCollapseEl && navCollapseEl.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
                bsCollapse.hide();
            }
        });
    });

    // 3. Highlight nav link corresponding to the section currently on screen
    const sections = [
        { id: "home", element: document.getElementById("home") },
        { id: "about", element: document.getElementById("about") },
        { id: "rooms", element: document.getElementById("rooms") },
        { id: "contact", element: document.getElementById("contact") }
    ].filter((item) => item.element !== null);

    const setActiveNavLink = (sectionId) => {
        navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${sectionId}`;
            link.classList.toggle("active", isMatch);
            if (isMatch) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    const updateActiveSectionOnScroll = () => {
        const scrollMarker = window.scrollY + 140;
        let currentId = "home";

        for (const sec of sections) {
            if (sec.element.offsetTop <= scrollMarker) {
                currentId = sec.id;
            }
        }

        // Ensure Contact highlights near the bottom of the page
        const nearBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (nearBottom) {
            currentId = "contact";
        }

        setActiveNavLink(currentId);
    };

    window.addEventListener("scroll", updateActiveSectionOnScroll, { passive: true });
    updateActiveSectionOnScroll();

    // 4. Pre-select room type when clicking "Book" and show a toast
    const roomSelect = document.getElementById("roomType");
    document.querySelectorAll(".select-room-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const roomName = btn.getAttribute("data-room");
            if (roomSelect && roomName) {
                roomSelect.value = roomName;
                roomSelect.classList.remove("is-invalid");
                showToast(`${roomName} selected in the booking form.`);
            }
        });
    });

    // 5. Bootstrap form validation + confirmation alert + toast
    const form = document.getElementById("bookingForm");
    const successAlert = document.getElementById("enquirySuccess");
    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!form.checkValidity()) {
                event.stopPropagation();
                if (successAlert) {
                    successAlert.classList.add("d-none");
                }
                showToast("Please fill in all required fields correctly.");
            } else {
                if (successAlert) {
                    successAlert.classList.remove("d-none");
                    successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }
                showToast("Booking enquiry ready! Our front desk will reply soon.");
            }
            form.classList.add("was-validated");
        });
    }
});