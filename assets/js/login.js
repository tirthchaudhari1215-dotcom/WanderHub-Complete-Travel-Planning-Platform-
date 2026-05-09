const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const mobile = document.getElementById("mobile").value.trim();

  if (!firstName || !lastName || !mobile) {
    alert("Please fill all fields");
    return;
  }

  if (!/^[0-9]{10}$/.test(mobile)) {
    alert("Enter valid 10-digit mobile number");
    return;
  }

  const user = {
    name: firstName + " " + lastName,
    mobile: mobile
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Login successful!");
  window.location.href = "../index.html";
});
