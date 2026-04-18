let currentPage = 1;
let totalPages = 4; // ab 4 pages hi hai

function nextPage() {
  if (currentPage < totalPages) {
    document.getElementById("page" + currentPage).classList.remove("active");
    document.getElementById("page" + currentPage).classList.add("prev");

    currentPage++;

    document.getElementById("page" + currentPage).classList.add("active");
  }
}