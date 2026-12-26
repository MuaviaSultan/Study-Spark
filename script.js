// Wait until the HTML is ready before we touch the page
document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  // Toggle the mobile menu open and closed
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuBtn.textContent = isOpen ? "Close" : "Menu";
  });

  // Close the menu after a link is clicked (helpful on phones)
  navLinks.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      navLinks.classList.remove("open");
      menuBtn.textContent = "Menu";
    }
  });

  // Check the contact form before "sending"
  // This demo does not send data to a server. It only shows a message.
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    formMessage.className = "form-message";

    if (name === "" || email === "" || message === "") {
      formMessage.textContent = "Please fill in every field.";
      formMessage.classList.add("err");
      return;
    }

    // A simple check: the email should contain @ and a dot
    if (!email.includes("@") || !email.includes(".")) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.classList.add("err");
      return;
    }

    formMessage.textContent = "Thanks, " + name + "! Your message is ready. (Demo only — nothing was sent.)";
    formMessage.classList.add("ok");
    form.reset();
  });
});
