// Select all required form fields, progress bar, and status message
const formFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("progressBar");
const progressMessage = document.getElementById("progressMessage");
const membershipForm = document.getElementById("membershipForm");

// Function to calculate completion percentage (25% per filled field)
function updateFormProgress() {
    let filledCount = 0;

    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    if (percentage === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "";
    }
}

// Listen for typing ('input') and dropdown selection ('change') on every field
formFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Handle form submission
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit! Your membership application has been received.");
    membershipForm.reset();
    updateFormProgress();
});