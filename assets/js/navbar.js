// Inject shared navbar only if container exists
const navbarContainer = document.getElementById("navbar-container");
if (navbarContainer) {
  navbarContainer.innerHTML = `
    <nav class="navbar">
      <a href="index.html" class="nav-link">Welcome</a>
      <a href="explore.html" class="nav-link">Explore Stories</a>
      <a href="community.html" class="nav-link">Community</a>
      <a href="resources.html" class="nav-link">Resources</a>
      <a href="about.html" class="nav-link">About</a>
    </nav>
  `;

  // Highlight the active link
  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}
