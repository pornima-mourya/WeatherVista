
function navigateToPage() {

    const page = window.location.hash || "#home";

    const allowedPages = ["#home", "#forecast", "#about"];

    const selectedPage = allowedPages.includes(page)
        ? page
        : "#home";

    document.querySelectorAll(".page").forEach(section => {
        section.hidden = true;
    });

    document.querySelector(selectedPage).hidden = false;
}

// Run when website opens
navigateToPage();

// Run when navigation link changes
window.addEventListener("hashchange", navigateToPage);
