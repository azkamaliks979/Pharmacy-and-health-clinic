document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("appointmentForm");
  if (!form) {
    return;
  }

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const departmentInput = document.getElementById("department");
  const dateInput = document.getElementById("date");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const departmentError = document.getElementById("departmentError");
  const dateError = document.getElementById("dateError");
  const confirmation = document.getElementById("confirmation");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function clearMessages() {
    if (nameError) nameError.textContent = "";
    if (emailError) emailError.textContent = "";
    if (departmentError) departmentError.textContent = "";
    if (dateError) dateError.textContent = "";
    if (confirmation) confirmation.textContent = "";
  }

  function getSelectedVisitType() {
    const checkedVisit = form.querySelector('input[name="visit"]:checked');
    if (checkedVisit && checkedVisit.value) {
      return checkedVisit.value.toLowerCase();
    }
    return "appointment";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearMessages();

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const department = departmentInput ? departmentInput.value.trim() : "";
    const date = dateInput ? dateInput.value.trim() : "";
    const visit = getSelectedVisitType();

    let isValid = true;

    if (name.length < 3) {
      if (nameError) {
        nameError.textContent = "Please enter your full name (at least 3 letters).";
      }
      isValid = false;
    }

    if (!emailPattern.test(email)) {
      if (emailError) {
        emailError.textContent = "Please enter a valid email address.";
      }
      isValid = false;
    }

    if (department === "") {
      if (departmentError) {
        departmentError.textContent = "Please select a department.";
      }
      isValid = false;
    }

    const today = new Date().toISOString().split("T")[0];
    if (date === "" || date < today) {
      if (dateError) {
        dateError.textContent = "Please choose today's date or a future date.";
      }
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    if (confirmation) {
      confirmation.textContent =
        "Thank you, " +
        name +
        "! Your " +
        visit +
        " request for " +
        department +
        " on " +
        date +
        " has been received.";
    }

    form.reset();
  });
});
