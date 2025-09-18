// Handle button click and show Thank You message
const button = document.getElementById("submitBtn");
const popup = document.getElementById("thankyou");
const form = document.getElementById("contractForm");

button.addEventListener("click", () => { 
  // Simulate form submission
  form.reset();
  // Clear the form
  popup.classList.add("show");
  
// Hide message after 4 seconds
  setTimeout(() => {
    popup.classList.remove("show");
  }, 4000); 

}); 