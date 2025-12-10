// Select form and success message area
const form = document.getElementById("jobForm");
const successMessage = document.getElementById("successMessage");

// When form is submitted
form.addEventListener("submit", function(event) {
    
    // Prevent page refresh
    event.preventDefault();

    // Validate radio buttons (availability)
    const availability = document.querySelector('input[name="availability"]:checked');
    if (!availability) {
        alert("Please select availability (Full-Time or Part-Time).");
        return;
    }

    // Show success message
    successMessage.textContent = "Your application has been submitted successfully!";
    
    // Clear form fields
    form.reset();
});
