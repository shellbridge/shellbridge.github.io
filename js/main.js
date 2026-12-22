// ShellBridge site: small progressive enhancements only. The page works without JavaScript.
// The Download section is generated into download/index.html by shellbridge-daemon/scripts/publish-downloads.sh.
(function () {
  "use strict";

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // Close other FAQ entries when one opens, so the list stays scannable.
  var faqItems = document.querySelectorAll("#faq details");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
