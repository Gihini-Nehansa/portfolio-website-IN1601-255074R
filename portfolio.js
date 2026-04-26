let menuIcon =
  document.querySelector(
    "#menu-icon",
  ); /* Select the menu icon element by its ID */
let navbar =
  document.querySelector(
    ".navbar",
  ); /* Select the navbar element by its class */

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x"); // Toggle the 'bx-x' class on the menu
  navbar.classList.toggle("active"); // Toggle the 'active' class on the navbar
};
const pet = document.getElementById("pet");/* Select the pet element by its ID */

// Random movement
setInterval(() => {
  const x = Math.random() * 50 - 25;
  const y = Math.random() * 50 - 25;
  pet.style.transform = `translate(${x}px, ${y}px)`;
}, 2000);


// ===== TAB SWITCHING FUNCTIONALITY =====
const tabLinks = document.querySelectorAll(".tab-link");
const tabContents = document.querySelectorAll(".tab-content");

// Function to switch tabs
function switchTab(tabName) {
  // Hide all tabs
  tabContents.forEach(tab => {
    tab.classList.remove("active");
  });

  // Remove active class from all links
  tabLinks.forEach(link => {
    link.classList.remove("active");
  });

  // Show selected tab
  const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
  if (activeTab && activeTab.classList.contains("tab-content")) {
    activeTab.classList.add("active");
  }

  // Add active class to clicked link
  const activeLink = document.querySelector(`.tab-link[data-tab="${tabName}"]`);
  if (activeLink) {
    activeLink.classList.add("active");
  }

  // Close mobile menu after clicking
  menuIcon.classList.remove("bx-x");
  navbar.classList.remove("active");
}

// Add click event listeners to tab links
tabLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const tabName = link.getAttribute("data-tab");
    switchTab(tabName);
  });
});

// Initialize first tab as active
switchTab("home");

// Handle Contact button click from home section
const contactBtn = document.querySelector(".btn-contact");
if (contactBtn) {
  contactBtn.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("contact");
  });
}

// ===== FORM FUNCTIONALITY =====
const contactForm = document.querySelector(".contact form");
if (contactForm) {
  const formInputs = {
    fullName: contactForm.querySelector('input[name="fullName"]'),
    email: contactForm.querySelector('input[name="email"]'),
    phone: contactForm.querySelector('input[name="phone"]'),
    subject: contactForm.querySelector('input[name="subject"]'),
    message: contactForm.querySelector('textarea[name="message"]')
  };

  // Validation rules
  const validationRules = {
    fullName: (value) => value.trim().length > 0,
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    phone: (value) => /^[\d\s\-\+\(\)]{10,}$/.test(value),
    subject: (value) => value.trim().length > 0,
    message: (value) => value.trim().length > 0
  };

  // Error messages
  const errorMessages = {
    fullName: "Please enter a valid full name",
    email: "Please enter a valid email address",
    phone: "Please enter a valid phone number (minimum 10 digits)",
    subject: "Please enter a subject",
    message: "Please enter your message"
  };

  // Validate individual field
  function validateField(fieldName) {
    const input = formInputs[fieldName];
    const value = input.value;
    const isValid = validationRules[fieldName](value);

    if (!isValid) {
      showFieldError(input, errorMessages[fieldName]);
      return false;
    } else {
      clearFieldError(input);
      return true;
    }
  }

  // Show field error
  function showFieldError(input, message) {
    removeOldError(input);
    const errorDiv = document.createElement("div");
    errorDiv.className = "error-message";
    errorDiv.textContent = message;
    input.parentNode.insertBefore(errorDiv, input.nextSibling);
    input.classList.add("input-error");
  }

  // Clear field error
  function clearFieldError(input) {
    removeOldError(input);
    input.classList.remove("input-error");
  }

  // Remove old error message
  function removeOldError(input) {
    const existingError = input.parentNode.querySelector(".error-message");
    if (existingError) {
      existingError.remove();
    }
  }

  // Real-time validation on blur and input
  Object.entries(formInputs).forEach(([fieldName, input]) => {
    input.addEventListener("blur", () => validateField(fieldName));
    input.addEventListener("input", () => {
      if (input.classList.contains("input-error")) {
        validateField(fieldName);
      }
    });
  });

  // Form submission
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate all fields
    let isFormValid = true;
    Object.keys(formInputs).forEach(fieldName => {
      if (!validateField(fieldName)) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      // Get form data
      const formData = {
        fullName: formInputs.fullName.value,
        email: formInputs.email.value,
        phone: formInputs.phone.value,
        subject: formInputs.subject.value,
        message: formInputs.message.value,
        timestamp: new Date().toLocaleString()
      };

      // Store in localStorage
      const submissions = JSON.parse(localStorage.getItem("formSubmissions")) || [];
      submissions.push(formData);
      localStorage.setItem("formSubmissions", JSON.stringify(submissions));

      // Show success message
      showSuccessMessage();

      // Reset form
      contactForm.reset();

      // Clear any error states
      Object.values(formInputs).forEach(input => clearFieldError(input));
    }
  });

  // Show success message
  function showSuccessMessage() {
    const existingMessage = document.querySelector(".success-message");
    if (existingMessage) {
      existingMessage.remove();
    }

    const successDiv = document.createElement("div");
    successDiv.className = "success-message";
    successDiv.textContent = "✓ Message sent successfully! Thank you for reaching out.";
    contactForm.insertBefore(successDiv, contactForm.firstChild);

    // Remove success message after 5 seconds
    setTimeout(() => {
      successDiv.remove();
    }, 5000);
  }
}
function showMessage() {
        alert("Your message has been sent successfully! Thank you for reaching out.");
    }