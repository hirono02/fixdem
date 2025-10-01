// Function to fetch and load HTML content
const loadComponent = (selector, url) => {
    fetch(url)
        .then(response => response.text())
        .then(data => {
            document.querySelector(selector).innerHTML = data;
        })
        .catch(error => console.error(`Error loading ${url}:`, error));
};

// Load the header and footer when the document is ready
document.addEventListener("DOMContentLoaded", () => {
    loadComponent("#header", "header.html");
    loadComponent("#footer", "footer.html");
});