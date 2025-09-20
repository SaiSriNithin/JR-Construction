  window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > window.innerHeight - 600) {
      // after leaving hero image
      navbar.style.backgroundColor = " #3A5F7D";
    } else {
      // when over hero image
      navbar.style.backgroundColor = "transparent";
    }
  });