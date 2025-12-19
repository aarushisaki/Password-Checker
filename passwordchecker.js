const password = document.getElementById("password");
const strengthText = document.getElementById("strength");

password.addEventListener("input", function () {
  const val = password.value;

  let strength = 0;

  if (val.length >= 8) strength++;
  if (/[a-z]/.test(val)) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;  // special characters

  if (strength <= 2) {
    strengthText.textContent = "Weak";
    strengthText.className = "weak";
  } 
  else if (strength === 3 || strength === 4) {
    strengthText.textContent = "Medium";
    strengthText.className = "medium";
  } 
  else {
    strengthText.textContent = "Strong";
    strengthText.className = "strong";
  }
});
