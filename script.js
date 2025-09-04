// 🌙 Dark / Light Mode Toggle
const toggleBtn = document.getElementById("modeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleBtn.textContent = 
    document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// 🔥 Scroll Reveal Animation
const sections = document.querySelectorAll("section");

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.8;

  sections.forEach(sec => {
    const sectionTop = sec.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      sec.classList.add("show");
    } else {
      sec.classList.remove("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ✅ Contact Form Validation
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (!name || !email || !message) {
    alert("⚠️ Please fill out all fields.");
    return;
  }

  if (!email.includes("@")) {
    alert("⚠️ Please enter a valid email.");
    return;
  }

  alert("✅ Message sent successfully!");
  form.reset();
});
