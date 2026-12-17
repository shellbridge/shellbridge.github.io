// ShellBridge site: small progressive enhancements only. The page works without JavaScript.
(function () {
  "use strict";

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // Download cards. The daemon release workflow publishes downloads/manifest.json for the newest
  // stable release (shellbridge-daemon/scripts/publish-downloads.sh). The page renders the files it
  // lists, under the card for their platform. Without a manifest, or without files for a platform,
  // the card keeps its "Coming soon" state.
  var SAFE_FILE_NAME = /^[A-Za-z0-9._-]+$/;
  var SHA256_HEX = /^[0-9a-f]{64}$/;
  var PLATFORMS = ["windows", "macos", "linux"];

  var cards = document.querySelectorAll(".dl-card[data-platform]");
  if (cards.length && window.fetch) {
    fetch("downloads/manifest.json", { cache: "no-cache" })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (manifest) {
        if (manifest) renderManifest(manifest, cards);
      })
      .catch(function () { /* No manifest yet: the cards stay "Coming soon". */ });
  }

  function renderManifest(manifest, cards) {
    var version = document.getElementById("dl-version");
    if (version && typeof manifest.version === "string") {
      var label = "Latest release: v" + manifest.version;
      if (typeof manifest.published === "string") label += " · " + manifest.published.slice(0, 10);
      version.textContent = label;
    }

    var files = Array.isArray(manifest.files) ? manifest.files : [];
    cards.forEach(function (card) {
      var platform = card.getAttribute("data-platform");
      if (PLATFORMS.indexOf(platform) === -1) return;
      var mine = files.filter(function (file) {
        return file && file.platform === platform && SAFE_FILE_NAME.test(file.name);
      }).map(function (file) {
        return {
          name: file.name,
          size: typeof file.size === "number" ? file.size : 0,
          sha256: SHA256_HEX.test(file.sha256) ? file.sha256 : ""
        };
      });
      if (mine.length) renderDownloads(card, mine);
    });
  }

  function renderDownloads(card, files) {
    var slot = card.querySelector(".dl-slot");
    if (!slot) return;
    slot.textContent = "";

    files.forEach(function (info) {
      var link = document.createElement("a");
      link.className = "btn btn-primary";
      link.href = "downloads/" + encodeURIComponent(info.name);
      link.setAttribute("download", "");
      link.textContent = "Download " + info.name;
      slot.appendChild(link);

      if (info.size || info.sha256) {
        var meta = document.createElement("p");
        meta.className = "dl-meta";
        var parts = [];
        if (info.size) parts.push(formatSize(info.size));
        if (info.sha256) parts.push("SHA-256 ");
        meta.appendChild(document.createTextNode(parts.join(" · ")));
        if (info.sha256) {
          var hash = document.createElement("code");
          hash.textContent = info.sha256;
          meta.appendChild(hash);
        }
        slot.appendChild(meta);
      }
    });
    card.classList.remove("muted");
  }

  function formatSize(bytes) {
    if (bytes >= 1048576) return (Math.round(bytes / 1048576 * 10) / 10).toFixed(1) + " MB";
    return Math.max(1, Math.round(bytes / 1024)) + " KB";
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
