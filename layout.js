(function () {
  var scriptEl = document.currentScript;
  var rootPrefix = (scriptEl && scriptEl.dataset.root) || "./";

  function injectComponent(selector, url, onReady) {
    var target = document.querySelector(selector);
    if (!target) return;

    fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error("Failed to load " + url);
        return res.text();
      })
      .then(function (html) {
        target.innerHTML = html.replace(/\{\{ROOT\}\}/g, rootPrefix);
        if (typeof onReady === "function") onReady(target);
      })
      .catch(function (err) {
        console.warn(err);
      });
  }

  function initHeader(headerRoot) {
    var toggle = headerRoot.querySelector(".menu-toggle");
    var nav = headerRoot.querySelector(".main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 780 && nav.classList.contains("is-open")) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    var currentPath = window.location.pathname.split("/").pop() || "index.html";
    headerRoot.querySelectorAll("a[href]").forEach(function (a) {
      var hrefFile = a.getAttribute("href").split("/").pop();
      if (hrefFile === currentPath) {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  injectComponent("#site-header", rootPrefix + "components/header.html", initHeader);
  injectComponent("#site-footer", rootPrefix + "components/footer.html");
})();
