document.addEventListener("DOMContentLoaded", function () {
  const body = document.body;
  const sectionImages = document.querySelectorAll(".section-card img");
  const footer = document.querySelector("footer");

  // تأثير الصور عند المرور والنقر
  sectionImages.forEach(img => {
    img.addEventListener("mouseenter", () => {
      img.style.transform = "scale(1.08) rotate(1deg)";
      img.style.transition = "transform 0.3s ease";
      img.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";   
    });

    img.addEventListener("mouseleave", () => {
      img.style.transform = "scale(1) rotate(0deg)";
      img.style.boxShadow = "none";
    });
  });

  // تأثير الفوتر
  if (footer) {
    footer.addEventListener("mouseenter", () => {
      footer.style.background = "#09ff00ff";
      footer.style.color = "#ffffffff";
      footer.style.transition = "background 0.4s ease, color 0.4s ease";
    });

    footer.addEventListener("mouseleave", () => {
      footer.style.background = "";
      footer.style.color = "";
    });

    footer.addEventListener("click", () => {
      footer.style.transform = "scale(1.02)";
      setTimeout(() => {
        footer.style.transform = "scale(1)";
      }, 200);
    });
   }


});
