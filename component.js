async function loadComponent(elementId, filePath) {
    const element = document.getElementById(elementId);

    if (!element) return;

    try {
        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error(`Failed to load ${filePath}`);
        }

        element.innerHTML = await response.text();

    } catch (error) {
        console.error(error);
    }
}

async function loadLayout() {
    await Promise.all([
        loadComponent("site-header", "header.html"),
        loadComponent("site-footer", "footer.html")
    ]);

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const activeLink = document.querySelector(
        `.nav-links a[data-page="${currentPage}"]`
    );

    if (activeLink) {
        activeLink.innerHTML = `<b>${activeLink.textContent}</b>`;
        activeLink.setAttribute("aria-current", "page");
    }
}

document.addEventListener("DOMContentLoaded", loadLayout);