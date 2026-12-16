(() => {
    const navigation = performance.getEntriesByType("navigation")[0];
    const isReload = navigation ? navigation.type === "reload" : false;

    if (isReload) {
        if ("scrollRestoration" in history) {
            history.scrollRestoration = "manual";
        }

        window.addEventListener("pageshow", () => {
            if (window.location.hash) {
                history.replaceState(null, "", window.location.pathname + window.location.search);
            }

            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }, { once: true });
    }
})();

<script>
    // Loading screen
    window.addEventListener("load", () => {
      window.setTimeout(() => document.getElementById("loader").classList.add("hide"), 450);
    });

    // Dark mode: remember the visitor's choice on this device
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("mark-site-theme");
    if (savedTheme === "dark") document.body.classList.add("dark");
    updateThemeButton();

    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem("mark-site-theme", document.body.classList.contains("dark") ? "dark" : "light");
      updateThemeButton();
    });

    function updateThemeButton() {
      const isDark = document.body.classList.contains("dark");
      themeToggle.textContent = isDark ? "☀" : "☾";
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }

    // Typing animation
    const phrases = ["Technology Enthusiast", "BSIT Student", "Lifelong Learner"];
    const typedText = document.getElementById("typedText");
    let phraseIndex = 0, letterIndex = 0, deleting = false;

    function typeEffect() {
      const current = phrases[phraseIndex];
      typedText.textContent = current.substring(0, letterIndex);
      if (!deleting && letterIndex < current.length) {
        letterIndex++;
        setTimeout(typeEffect, 95);
      } else if (deleting && letterIndex > 0) {
        letterIndex--;
        setTimeout(typeEffect, 48);
      } else {
        deleting = !deleting;
        if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeEffect, deleting ? 1200 : 350);
      }
    }
    typeEffect();

    // Reveal sections as they enter the viewport
    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealItems.forEach(item => observer.observe(item));
    } else {
      revealItems.forEach(item => item.classList.add("visible"));
    }

    // Live local clock and date
    function updateClock() {
      const now = new Date();
      document.getElementById("clock").textContent = now.toLocaleTimeString([], {
        hour: "2-digit", minute: "2-digit", second: "2-digit"
      });
      document.getElementById("date").textContent = now.toLocaleDateString([], {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      });
    }
    updateClock();
    setInterval(updateClock, 1000);
    document.getElementById("year").textContent = new Date().getFullYear();
  </script>