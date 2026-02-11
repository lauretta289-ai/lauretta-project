
document.addEventListener("DOMContentLoaded", () => {

  // ===== GET MODAL ELEMENTS =====
  const loginModal = document.getElementById("loginModal");
  const signupModal = document.getElementById("signupModal");
  const bookModal = document.getElementById("bookModal");

  // ===== GET BUTTONS =====
  const loginBtn = document.querySelector(".login");
  const signupBtn = document.querySelector(".signup");
  const bookButtons = document.querySelectorAll(".cta-button"); // all CTA buttons

  // ===== CLOSE BUTTONS =====
  const closeBtns = document.querySelectorAll(".close");

  // ===== OPEN MODALS =====
  if (loginBtn) loginBtn.addEventListener("click", () => loginModal.style.display = "block");
  if (signupBtn) signupBtn.addEventListener("click", () => signupModal.style.display = "block");
  bookButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      bookModal.style.display = "block";
    });
  });

  // ===== CLOSE MODALS WHEN CLICKING X =====
  closeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      if (loginModal) loginModal.style.display = "none";
      if (signupModal) signupModal.style.display = "none";
      if (bookModal) bookModal.style.display = "none";
    });
  });

  // ===== CLOSE MODALS WHEN CLICKING OUTSIDE =====
  window.addEventListener("click", (e) => {
    if (e.target == loginModal) loginModal.style.display = "none";
    if (e.target == signupModal) signupModal.style.display = "none";
    if(e.arget == bookModal) bookModal.style.display = "none";
  });

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
// ===== FADE-IN ON SCROLL =====
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
  threshold: 0.1, // trigger when 10% is visible
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// ===== BACK TO TOP BUTTON =====
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


const form = document.getElementById("contactForm");
const responseMessage = document.getElementById("responseMessage");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // Prevent page reload

  const formData = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };


  try {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    if (data.success) {
      responseMessage.textContent = "Message sent successfully! 🎉";
      form.reset();
    } else {
      responseMessage.textContent = "Something went wrong.";
    }
  } catch (err) {
    responseMessage.textContent = "Error sending message. Try again.";
    console.error(err);
  }
});
