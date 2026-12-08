const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test((email || "").trim());
}

export function validateRegisterForm({ name, email, password, confirmPassword }) {
  if (!name || name.trim().length < 2) {
    return "Name must be at least 2 characters.";
  }
  if (!isValidEmail(email)) {
    return "Please enter a valid email address.";
  }
  if (!password || password.length < 8) {
    return "Password must be at least 8 characters.";
  }
  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }
  return "";
}

export function validateLoginForm({ email, password }) {
  if (!isValidEmail(email)) {
    return "Please enter a valid email address.";
  }
  if (!password) {
    return "Password is required.";
  }
  return "";
}
