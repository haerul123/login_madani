(function () {
  const pass = document.getElementById("password");
  const toggle = document.getElementById("togglePass");
  const remember = document.getElementById("rememberUser");
  const btn = document.getElementById("btnLogin");

  // Restore username
  try {
    const saved = localStorage.getItem("hotspot_username");
    if (saved && document.login && document.login.username) {
      document.login.username.value = saved;
      if (remember) remember.checked = true;
    }
  } catch (e) {}

  // Toggle password
  if (toggle && pass) {
    toggle.addEventListener("click", () => {
      pass.type = (pass.type === "password") ? "text" : "password";
    });
  }

  // Loading + remember username
  if (document.login) {
    document.login.addEventListener("submit", function () {
      try {
        if (remember && remember.checked && document.login.username) {
          localStorage.setItem("hotspot_username", document.login.username.value || "");
        } else {
          localStorage.removeItem("hotspot_username");
        }
      } catch (e) {}

      if (btn) btn.classList.add("loading");
    });
  }
})();
``