const progressBar = document.querySelector(".scroll-progress");
const cursorGlow = document.querySelector(".cursor-glow");
const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const magneticItems = document.querySelectorAll(".magnetic");
const projectCards = document.querySelectorAll(".project-card");
const heroPanel = document.querySelector(".hero-panel");

const updateScrollProgress = () => {
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  document.body.classList.toggle("nav-scrolled", scrollTop > 30);
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
    }
  });
}, {
  threshold: 0.16,
});

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 40, 280)}ms`;
  revealObserver.observe(item);
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const targetId = entry.target.getAttribute("id");
    const link = document.querySelector(`.nav-links a[href="#${targetId}"]`);

    if (!link) {
      return;
    }

    if (entry.isIntersecting) {
      navLinks.forEach((navLink) => navLink.classList.remove("is-active"));
      link.classList.add("is-active");
    }
  });
}, {
  rootMargin: "-40% 0px -45% 0px",
  threshold: 0,
});

sections.forEach((section) => sectionObserver.observe(section));

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

if (window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;

    if (heroPanel) {
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 18;
      heroPanel.style.transform = `translate3d(${x * -0.4}px, ${y * -0.4}px, 0)`;
    }
  });
}

magneticItems.forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

projectCards.forEach((card) => {
  const accent = card.dataset.accent;
  if (accent) {
    card.style.setProperty("--card-accent", accent);
  }

  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.background = `
      radial-gradient(circle at ${x}% ${y}%, rgba(255, 255, 255, 0.11), transparent 34%),
      linear-gradient(180deg, rgba(255, 248, 238, 0.08), rgba(255, 248, 238, 0.03))
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.background = "";
  });
});
