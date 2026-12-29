const menuToggle = document.querySelector("#menu-toggle");
const mainMenu = document.querySelector("#main-menu");

if (menuToggle && mainMenu) {
	const setMenuOpen = (isOpen) => {
		menuToggle.setAttribute("aria-expanded", String(isOpen));
		menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
		mainMenu.classList.toggle("hidden", !isOpen);
		mainMenu.classList.toggle("flex", isOpen);
	};

	menuToggle.addEventListener("click", () => {
		setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
	});

	mainMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
		link.addEventListener("click", () => setMenuOpen(false));
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
			setMenuOpen(false);
			menuToggle.focus();
		}
	});

	document.addEventListener("click", (event) => {
		if (
			menuToggle.getAttribute("aria-expanded") === "true" &&
			!mainMenu.contains(event.target) &&
			!menuToggle.contains(event.target)
		) {
			setMenuOpen(false);
		}
	});

	window.matchMedia("(min-width: 1024px)").addEventListener("change", () => setMenuOpen(false));
}
