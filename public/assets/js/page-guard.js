(function (window) {
  const LOGIN_PATH = "login.html";

  function redirectToLogin() {
    window.location.replace(LOGIN_PATH);
  }

  function hasAuth() {
    return !!window.Auth;
  }

  function guardMainPage() {
    if (!hasAuth() || typeof window.Auth.guardMainPage !== "function") {
      redirectToLogin();
      return;
    }
    window.Auth.guardMainPage();
  }

  function guardAdminPage() {
    if (!hasAuth() || typeof window.Auth.guardAdminPage !== "function") {
      redirectToLogin();
      return;
    }
    window.Auth.guardAdminPage();
  }

  async function ensureMainAccess() {
    if (!hasAuth() || typeof window.Auth.checkAccess !== "function") {
      redirectToLogin();
      return false;
    }

    const result = await window.Auth.checkAccess({ requireAdmin: false });
    if (!result.allowed) {
      redirectToLogin();
      return false;
    }

    return true;
  }

  async function ensureAdminAccess() {
    if (!hasAuth() || typeof window.Auth.checkAccess !== "function") {
      redirectToLogin();
      return false;
    }

    const result = await window.Auth.checkAccess({ requireAdmin: true });
    if (!result.allowed) {
      redirectToLogin();
      return false;
    }

    return true;
  }

  window.PageGuard = {
    redirectToLogin,
    guardMainPage,
    guardAdminPage,
    ensureMainAccess,
    ensureAdminAccess,
  };
})(window);
