/* Awadh Hospital Pharmacy — public record behaviour (progressive enhancement).
 * No cookies, no storage, no third-party calls. Everything below only enhances
 * static HTML that is already complete and readable without JavaScript.
 */
(function () {
  "use strict";

  var doc = document;

  /* ------------------------------------------------ language links keep hash */
  function syncLangLinks() {
    if (!location.hash) return;
    var links = doc.querySelectorAll("[data-lang-link]");
    for (var i = 0; i < links.length; i++) {
      var base = links[i].getAttribute("href").split("#")[0];
      links[i].setAttribute("href", base + location.hash);
    }
  }
  syncLangLinks();

  /* ------------------------------------------------------------ mobile menu */
  var navToggle = doc.querySelector("[data-nav-toggle]");
  var navMenu = doc.getElementById("site-menu");
  if (navToggle && navMenu) {
    var navLabel = navToggle.querySelector("[data-nav-toggle-text]");
    var labelOpen = navToggle.getAttribute("data-label-open") || "Sections";
    var labelClose = navToggle.getAttribute("data-label-close") || "Close";

    var isOpen = function () {
      return navToggle.getAttribute("aria-expanded") === "true";
    };
    var setNav = function (open) {
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navMenu.classList.toggle("is-open", open);
      if (navLabel) navLabel.textContent = open ? labelClose : labelOpen;
    };

    navToggle.addEventListener("click", function () {
      setNav(!isOpen());
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        setNav(false);
        navToggle.focus();
      }
    });

    navMenu.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.closest && target.closest("a")) setNav(false);
    });

    doc.addEventListener("click", function (event) {
      if (!isOpen()) return;
      var t = event.target;
      if (t && t.closest && (t.closest("#site-menu") || t.closest("[data-nav-toggle]"))) return;
      setNav(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && isOpen()) setNav(false);
    });
  }

  /* --------------------------------------------------------- reveal on scroll */
  var reveals = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));
  function revealAll() {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
  }
  if (reveals.length) {
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
      );
      reveals.forEach(function (el) {
        io.observe(el);
      });
      window.addEventListener("beforeprint", revealAll);
      // Safety net: if something goes wrong with observation, content is never hidden.
      window.setTimeout(function () {
        var stuck = reveals.filter(function (el) {
          return !el.classList.contains("is-in") && el.getBoundingClientRect().top < window.innerHeight;
        });
        stuck.forEach(function (el) {
          el.classList.add("is-in");
        });
      }, 1200);
    } else {
      revealAll();
    }
  }

  /* ----------------------------------------------------------- print buttons */
  var printButtons = doc.querySelectorAll("[data-print]");
  for (var p = 0; p < printButtons.length; p++) {
    printButtons[p].addEventListener("click", function () {
      window.print();
    });
  }

  /* --------------------------------------------------------- stock filtering */
  var stockSearch = doc.querySelector("[data-stock-search]");
  var stockRows = Array.prototype.slice.call(doc.querySelectorAll("[data-stock-row]"));
  if (stockSearch && stockRows.length) {
    var stockTabs = Array.prototype.slice.call(doc.querySelectorAll("[data-stock-filter]"));
    var stockCount = doc.querySelector("[data-stock-count]");
    var stockEmpty = doc.querySelector("[data-stock-empty]");
    var stockReset = doc.querySelector("[data-stock-reset]");
    var stockState = { q: "", status: "all" };

    var applyStock = function () {
      var query = stockState.q.trim().toLowerCase();
      var terms = query ? query.split(/\s+/) : [];
      var shown = 0;
      stockRows.forEach(function (row) {
        var okStatus = stockState.status === "all" || row.getAttribute("data-status") === stockState.status;
        var haystack = row.getAttribute("data-search") || "";
        var okSearch = terms.every(function (term) {
          return haystack.indexOf(term) !== -1;
        });
        var show = okStatus && okSearch;
        row.hidden = !show;
        if (show) shown++;
      });
      if (stockCount) {
        var tpl = stockCount.getAttribute("data-tpl") || "{shown} / {total}";
        stockCount.textContent = tpl.replace("{shown}", shown).replace("{total}", stockRows.length);
      }
      if (stockEmpty) stockEmpty.hidden = shown !== 0;
      if (stockReset) stockReset.hidden = !(query || stockState.status !== "all");
    };

    stockSearch.addEventListener("input", function () {
      stockState.q = stockSearch.value;
      applyStock();
    });

    stockTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        stockState.status = tab.getAttribute("data-stock-filter") || "all";
        stockTabs.forEach(function (other) {
          other.setAttribute("aria-pressed", other === tab ? "true" : "false");
        });
        applyStock();
      });
    });

    if (stockReset) {
      stockReset.addEventListener("click", function () {
        stockState.q = "";
        stockState.status = "all";
        stockSearch.value = "";
        stockTabs.forEach(function (tab) {
          tab.setAttribute("aria-pressed", tab.getAttribute("data-stock-filter") === "all" ? "true" : "false");
        });
        applyStock();
        stockSearch.focus();
      });
    }

    applyStock();
  }

  /* --------------------------------------------------------- price filtering */
  var priceSearch = doc.querySelector("[data-price-search]");
  var priceRows = Array.prototype.slice.call(doc.querySelectorAll("[data-price-row]"));
  if (priceSearch && priceRows.length) {
    var priceCount = doc.querySelector("[data-price-count]");
    var priceEmpty = doc.querySelector("[data-price-empty]");
    var priceReset = doc.querySelector("[data-price-reset]");

    var applyPrice = function () {
      var query = priceSearch.value.trim().toLowerCase();
      var terms = query ? query.split(/\s+/) : [];
      var shown = 0;
      priceRows.forEach(function (row) {
        var haystack = row.getAttribute("data-search") || "";
        var show = terms.every(function (term) {
          return haystack.indexOf(term) !== -1;
        });
        row.hidden = !show;
        if (show) shown++;
      });
      if (priceCount) {
        var tpl = priceCount.getAttribute("data-tpl") || "{shown} / {total}";
        priceCount.textContent = tpl.replace("{shown}", shown).replace("{total}", priceRows.length);
      }
      if (priceEmpty) priceEmpty.hidden = shown !== 0;
      if (priceReset) priceReset.hidden = !query;
    };

    priceSearch.addEventListener("input", applyPrice);

    if (priceReset) {
      priceReset.addEventListener("click", function () {
        priceSearch.value = "";
        applyPrice();
        priceSearch.focus();
      });
    }

    applyPrice();

    var priceRegion = doc.querySelector("[data-price-region]");
    var priceHint = doc.querySelector("[data-price-hint]");
    if (priceRegion && priceHint) {
      var updatePriceHint = function () {
        priceHint.hidden = priceRegion.scrollWidth <= priceRegion.clientWidth + 1;
      };
      updatePriceHint();
      window.addEventListener("resize", updatePriceHint);
      window.addEventListener("load", updatePriceHint);
      if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(updatePriceHint);
    }
  }
})();
