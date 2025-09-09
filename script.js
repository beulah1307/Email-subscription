function subscribe() {
  const emailInput = document.getElementById("email");
  const message = document.getElementById("message");
  const email = emailInput.value.trim();

  // Simple email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!emailPattern.test(email)) {
    message.style.color = "red";
    message.innerText = "Please enter a valid email address.";
    return;
  }

  // Simulate success (replace this with real backend logic)
  message.style.color = "green";
  message.innerText = "Thank you for subscribing!";
  emailInput.value = "";
}
