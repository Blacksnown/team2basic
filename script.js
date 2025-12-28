document.addEventListener("DOMContentLoaded", function () {
  const content = document.getElementById("content");
  const links = document.querySelectorAll("#content a");
  const sections = document.querySelectorAll(".info-section");

  function hideAllSections() {
    sections.forEach((sec) => (sec.style.display = "none"));
  }

  function showPage(pageId) {
    // hide all info sections
    hideAllSections();
    // show or hide main content
    if (content)
      content.style.display = pageId === "content" ? "block" : "none";
    // show the target element if exists
    const target = document.getElementById(pageId);
    if (target) target.style.display = "block";
  }

  // expose globally so inline onclick (e.g. nav button) works
  window.showPage = showPage;

  // attach click handlers for links inside #content
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").replace("#", "");
      if (!targetId) return;
      if (content) content.style.display = "none";
      hideAllSections();
      const targetSection = document.getElementById(targetId);
      if (targetSection) targetSection.style.display = "block";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // add a "Quay về trang chủ" button to every .info-section if not already present
  sections.forEach((sec) => {
    if (!sec.querySelector(".back-to-home")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Quay về trang chủ";
      btn.className = "back-to-home";
      btn.addEventListener("click", () => {
        showPage("content");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      sec.appendChild(btn);
    }
  });

  // initial state
  showPage("content");
});
