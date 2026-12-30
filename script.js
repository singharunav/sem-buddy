const searchInput = document.getElementById("searchInput");
const dropdown = document.getElementById("searchDropdown");

// Selects every PDF button link inside <p><a href="...">
const pdfLinks = Array.from(document.querySelectorAll("p a")).map(link => {
    const prevList = link.closest("p")?.previousElementSibling;
    const heading = prevList ? prevList.querySelector("h3")?.textContent.trim() : "";
    return {
        title: link.textContent.trim(),
        href: link.getAttribute("href"),
        subject: heading || "Syllabus"
    };
});

function showDropdown(query) {
    const cleanQuery = query.trim().toLowerCase();
    dropdown.innerHTML = "";

    if (!cleanQuery) {
        dropdown.style.display = "none";
        return;
    }

    const matches = pdfLinks.filter(item =>
        item.title.toLowerCase().includes(cleanQuery) ||
        item.subject.toLowerCase().includes(cleanQuery)
    );

    if (matches.length === 0) {
        dropdown.innerHTML = '<div class="dropdown-empty">No matching PDFs found</div>';
    } else {
        matches.forEach(item => {
            const a = document.createElement("a");
            a.href = item.href;
            a.target = "_blank";
            a.className = "dropdown-item";
            a.innerHTML = `<span>${item.title}</span> <small>${item.subject}</small>`;
            dropdown.appendChild(a);
        });
    }

    dropdown.style.display = "block";
}

searchInput.addEventListener("input", () => showDropdown(searchInput.value));

document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrapper")) {
        dropdown.style.display = "none";
    }
});
