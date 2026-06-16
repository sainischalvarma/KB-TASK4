document.getElementById('jobForm').addEventListener('submit', function(event) {
    // Prevent the form from submitting normally
    event.preventDefault();

    // Get field values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    let isValid = true;

    // 1. Name Validation
    if (name === "") {
        showError('nameError', "Full Name is required.");
        isValid = false;
    } else {
        hideError('nameError');
    }

    // 2. Email Validation (Regex pattern)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError('emailError', "Please enter a valid email address.");
        isValid = false;
    } else {
        hideError('emailError');
    }

    // 3. Phone Validation (Numbers only, minimum 10 digits)
    const phonePattern = /^[0-9]{10,15}$/;
    if (!phonePattern.test(phone)) {
        showError('phoneError', "Enter a valid phone number (10-15 digits).");
        isValid = false;
    } else {
        hideError('phoneError');
    }

    // 4. Message Validation
    if (message.length < 20) {
        showError('messageError', "Message must be at least 20 characters long.");
        isValid = false;
    } else {
        hideError('messageError');
    }

    // If all fields are valid
    if (isValid) {
        document.getElementById('successMessage').style.display = 'block';
        document.getElementById('jobForm').reset(); // Clear form
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('successMessage').style.display = 'none';
        }, 5000);
    }
});

// Helper function to show error
function showError(id, message) {
    const errorSpan = document.getElementById(id);
    errorSpan.innerText = message;
    errorSpan.style.display = 'block';
}

// Helper function to hide error
function hideError(id) {
    const errorSpan = document.getElementById(id);
    errorSpan.style.display = 'none';
}