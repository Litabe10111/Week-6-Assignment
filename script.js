// ========== Event Handling for Greeting Button ==========
document.getElementById("greetBtn").addEventListener("click", function () {
    const name = document.getElementById("greetingName").value.trim();
    const output = document.getElementById("greetingOutput");

    if (name === "") {
        output.textContent = "Please enter your name to get a greeting.";
    } else {
        output.textContent = `Hello, ${name}! Welcome to our page.`;
    }
});

// ========== Event Handling for Toggle Button ==========
document.getElementById("toggleInfoBtn").addEventListener("click", function () {
    const info = document.getElementById("infoSection");
    info.style.display = info.style.display === "none" ? "block" : "none";
});

// ========== Custom Form Validation ==========
document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent form submission

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Simple validation
    if (name === "" || email === "" || message === "") {
        alert("All fields are required!");
        return;
    }

    // Custom email validation (not HTML5)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // If all is good
    alert("Thank you for your feedback!");
    this.reset();
});
