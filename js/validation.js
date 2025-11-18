document.addEventListener("DOMContentLoaded", function () {
  const myForm = document.getElementById("myForm");
  const password = document.getElementById("password");
  const cnfrmPassword = document.getElementById("cnfrmPassword");
  const emailAddr = document.getElementById("emailAddr");

  myForm.addEventListener("submit", function (event) {
    let isValid = true;

    clearErrMssg();

    const fullName = document.getElementById("fullName");
    const fullNameErr = document.getElementById("fullNameErr");

    const emailAddr = document.getElementById("emailAddr");
    const emailAddrErr = document.getElementById("emailAddrErr");

    const password = document.getElementById("password");
    const passwordErr = document.getElementById("passwordErr");

    const cnfrmPassword = document.getElementById("cnfrmPassword");
    const cnfrmPasswordErr = document.getElementById("cnfrmPasswordErr");

    const termsCndtns = document.getElementById("termsCndtns");
    const termsCndtnsErr = document.getElementById("termsCndtnsErr");

    if (fullName.value.trim() === "") {
      fullNameErr.textContent = "Full Name should not be empty.";

      isValid = false;
    }

    if (emailAddr.value.trim() === "") {
      emailAddrErr.textContent = "Email should not be empty";

      isValid = false;
    } else if (
      !(emailAddr.value.includes("@") && emailAddr.value.includes("."))
    ) {
      emailAddrErr.textContent = "Email should contain @ and .";

      isValid = false;
    }

    if (password.value.trim() === "") {
      passwordErr.textContent = "Password should not be empty";

      isValid = false;
    } else if (password.value.length < 8) {
      passwordErr.textContent = "Password must contain atleast 8 characters.";

      isValid = false;
    }

    if (cnfrmPassword.value.trim() === "") {
      cnfrmPasswordErr.textContent = "Confirm Password should not be empty.";

      isValid = false;
    } else if (cnfrmPassword.value.length < 8) {
      cnfrmPasswordErr.textContent =
        "Confirm Password must contain atleast 8 characters.";

      isValid = false;
    } else if (password.value != cnfrmPassword.value) {
      cnfrmPasswordErr.textContent =
        "Confirm Password must match the Password.";

      isValid = false;
    }

    if (!termsCndtns.checked) {
      termsCndtnsErr.textContent =
        "Please tick the box to agree to the Terms and Conditions.";

      isValid = false;
    }

    if (!isValid) {
      event.preventDefault();
    }
  });

  emailAddr.addEventListener("input", function () {
    const emailAddrErr = document.getElementById("emailAddrErr");

    if (!(emailAddr.value.includes("@") && emailAddr.value.includes("."))) {
      emailAddrErr.textContent = "Email should contain @ and .";
    }

    if (emailAddr.value.includes("@") && emailAddr.value.includes(".")) {
      emailAddrErr.textContent = "";
    }
  });

  password.addEventListener("input", function () {
    const passwordErr = document.getElementById("passwordErr");

    if (password.value.length < 8) {
      passwordErr.textContent = "Password must contain atleast 8 characters.";
    }

    if (password.value.length == 8) {
      passwordErr.textContent = "";
    }
  });

  cnfrmPassword.addEventListener("input", function () {
    const password = document.getElementById("password");

    const cnfrmPasswordErr = document.getElementById("cnfrmPasswordErr");

    if (password.value != "" && password.value != cnfrmPassword.value) {
      cnfrmPasswordErr.textContent = "Passwords do not match.";
    }

    if (password.value != "" && password.value == cnfrmPassword.value) {
      cnfrmPasswordErr.textContent = "";
    }
  });

  function clearErrMssg() {
    let errSpan = document.querySelectorAll('span[id$="Err"]');
    errSpan.forEach((span) => (span.textContent = ""));
  }
});
