// ── LOADER ──
window.addEventListener('load', function () {
  const loader = document.getElementById('loader');

  // Wait for bar animation to finish (2.2s delay + a little buffer)
  setTimeout(function () {
    loader.classList.add('hidden');

    // Remove from DOM after animation completes
    setTimeout(function () {
      loader.style.display = 'none';
    }, 750);
  }, 2800);
});

// ── NAV SCROLL SHADOW ──
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
