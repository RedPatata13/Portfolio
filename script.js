    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 30);
    });

    // Unified scroll-reveal observer
    // Handles both .reveal (fade + slide up) and .reveal-img (fade only)
    const allReveals = document.querySelectorAll('.reveal, .reveal-img');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings slightly if they appear together
          const delay = entry.target.classList.contains('reveal-img') ? 120 : i * 60;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    allReveals.forEach(el => observer.observe(el));

    // Hide broken/empty img tags so placeholder stays visible
    document.querySelectorAll('img').forEach(img => {
      img.addEventListener('error', () => { img.style.display = 'none'; });
      // If src is empty on load, also hide
      if (!img.src || img.src === window.location.href) img.style.display = 'none';
    });