const form = document.getElementById("registerForm");

// ROUTING FUNCTION
function showPage(page) {
  document.getElementById("formPage").classList.add("hidden");
  document.getElementById("successPage").classList.add("hidden");

  if (page === "form") {
    document.getElementById("formPage").classList.remove("hidden");
  } else {
    document.getElementById("successPage").classList.remove("hidden");
  }
}

// FORM VALIDATION
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;

  // Username Validation
  if (username.length < 3) {
    userError.textContent = "Username must be at least 3 characters";
    valid = false;
  } else {
    userError.textContent = "";
  }

  // Email Validation
  if (!email.includes("@")) {
    emailError.textContent = "Enter a valid email";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // Password Strength
  const strongPassword =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

  if (!strongPassword.test(password)) {
    passError.textContent =
      "Password must contain uppercase, number & symbol";
    valid = false;
  } else {
    passError.textContent = "";
  }

  // Confirm Password
  if (password !== confirm) {
    confirmError.textContent = "Passwords do not match";
    valid = false;
  } else {
    confirmError.textContent = "";
  }

  // SUCCESS
  if (valid) {
    document.getElementById("userData").innerHTML =
      `<b>Username:</b> ${username}<br>
       <b>Email:</b> ${email}`;

    showPage("success");
  }
});
