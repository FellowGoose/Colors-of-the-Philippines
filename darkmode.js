
/* =========================================
   SHARED DARK MODE CONTROLLER
   Add this file to every HTML page.
========================================= */

(function () {
    const STORAGE_KEY = "darkMode";

    function applySavedTheme() {
        const isDark = localStorage.getItem(STORAGE_KEY) === "enabled";
        document.body.classList.toggle("dark-mode", isDark);

        // The checkbox exists only on the Options page.
        const toggle = document.getElementById("darkModeToggle");

        if (toggle) {
            toggle.checked = isDark;

            toggle.addEventListener("change", function () {
                const enabled = toggle.checked;

                document.body.classList.toggle("dark-mode", enabled);

                localStorage.setItem(
                    STORAGE_KEY,
                    enabled ? "enabled" : "disabled"
                );
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applySavedTheme);
    } else {
        applySavedTheme();
    }
})();
