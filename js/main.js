/* AML · AML — site behaviour (no framework, no build step) */
(function () {
  "use strict";

  var STORE_KEY = "aml-requests";
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ---------- Local store (stands in for the Next.js server actions) ---------- */

  function emptyStore() {
    return { bookings: [], subscribers: [], messages: [] };
  }

  function readStore() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(STORE_KEY) || "null");
      if (!raw) return emptyStore();
      return {
        bookings: Array.isArray(raw.bookings) ? raw.bookings : [],
        subscribers: Array.isArray(raw.subscribers) ? raw.subscribers : [],
        messages: Array.isArray(raw.messages) ? raw.messages : [],
      };
    } catch (error) {
      return emptyStore();
    }
  }

  function writeStore(store) {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (error) {
      /* Private mode or storage disabled: the request still confirms on the page. */
    }
  }

  function makeId(prefix) {
    return prefix + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  }

  var store = {
    addBooking: function (input) {
      var data = readStore();
      var record = Object.assign({}, input, {
        id: makeId("AML"),
        status: "requested",
        createdAt: new Date().toISOString(),
      });
      data.bookings.unshift(record);
      writeStore(data);
      return record;
    },
    addSubscriber: function (email) {
      var data = readStore();
      var existing = data.subscribers.find(function (row) {
        return row.email.toLowerCase() === email.toLowerCase();
      });
      if (existing) return existing;
      var record = { id: makeId("SUB"), email: email, createdAt: new Date().toISOString() };
      data.subscribers.unshift(record);
      writeStore(data);
      return record;
    },
    addMessage: function (input) {
      var data = readStore();
      var record = Object.assign({}, input, { id: makeId("MSG"), createdAt: new Date().toISOString() });
      data.messages.unshift(record);
      writeStore(data);
      return record;
    },
  };

  function readJson(id) {
    var node = document.getElementById(id);
    if (!node) return null;
    try {
      return JSON.parse(node.textContent);
    } catch (error) {
      return null;
    }
  }

  function replay(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
  }

  /* ---------- Header ---------- */

  function initHeader() {
    var header = document.querySelector("[data-header]");
    if (!header) return;

    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = header.querySelector("[data-menu-toggle]");
    var panel = header.querySelector("#mobile-nav");
    if (!toggle || !panel) return;

    var setOpen = function (open) {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    };
    toggle.addEventListener("click", function () {
      setOpen(panel.hidden);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !panel.hidden) setOpen(false);
    });
  }

  /* ---------- DDA explorer ---------- */

  function initExplorer() {
    var root = document.querySelector("[data-explorer]");
    if (!root) return;
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[role=tab]"));
    var panel = root.querySelector("[role=tabpanel]");
    var word = panel.querySelector("[data-word]");
    var body = panel.querySelector("[data-body]");

    function select(index, focus) {
      tabs.forEach(function (tab, i) {
        var active = i === index;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      var tab = tabs[index];
      word.textContent = tab.dataset.word;
      word.className = "display t-7xl " + tab.dataset.tone;
      body.textContent = tab.dataset.body;
      panel.setAttribute("aria-labelledby", tab.id);
      replay(panel, "step-in");
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        select(index, false);
      });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % tabs.length;
        if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        if (next !== null) {
          event.preventDefault();
          select(next, true);
        }
      });
    });
  }

  /* ---------- Newsletter ---------- */

  function initNewsletter() {
    document.querySelectorAll("[data-newsletter]").forEach(function (form) {
      var input = form.querySelector("input[name=email]");
      var button = form.querySelector("button[type=submit]");
      var note = form.querySelector("[data-note]");

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var email = input.value.trim();
        if (!EMAIL.test(email)) {
          note.textContent = "Enter a valid email for The DDA Weekly.";
          note.hidden = false;
          return;
        }
        store.addSubscriber(email);
        input.disabled = true;
        button.disabled = true;
        button.textContent = "Subscribed";
        note.textContent = "You are on the list. The address is saved locally for this preview.";
        note.hidden = false;
      });
    });
  }

  /* ---------- Contact ---------- */

  function initContact() {
    var form = document.querySelector("[data-contact]");
    if (!form) return;
    var error = form.querySelector("[data-error]");
    var done = document.querySelector("[data-contact-done]");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var fullName = form.fullName.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();
      var problem = null;
      if (fullName.length < 2) problem = "Enter your name.";
      else if (!EMAIL.test(email)) problem = "Enter a valid email.";
      else if (message.length < 10) problem = "Write a short message so AML knows what you need.";

      if (problem) {
        error.textContent = problem;
        error.hidden = false;
        return;
      }
      var record = store.addMessage({ fullName: fullName, email: email, message: message });
      done.querySelector("[data-reference]").textContent = "Reference " + record.id + ".";
      form.hidden = true;
      done.hidden = false;
    });
  }

  /* ---------- Booking flow ---------- */

  function initBooking() {
    var form = document.querySelector("[data-booking]");
    if (!form) return;

    var services = readJson("services-data") || [];
    var params = new URLSearchParams(window.location.search);
    var state = {
      step: 0,
      intent: params.get("intent") === "book" ? "book" : "coaching",
      serviceId: services[0] ? services[0].id : "",
      paymentMethod: "",
    };
    var requested = params.get("service");
    if (requested && services.some(function (s) { return s.id === requested; })) {
      state.serviceId = requested;
    }

    var stepItems = form.querySelectorAll("[data-step-label]");
    var panels = form.querySelectorAll("[data-step]");
    var error = form.querySelector("[data-error]");
    var back = form.querySelector("[data-back]");
    var next = form.querySelector("[data-next]");
    var submit = form.querySelector("[data-submit]");
    var summary = form.querySelector("[data-summary]");
    var quantity = form.querySelector("input[name=quantity]");
    var success = document.querySelector("[data-booking-success]");

    function field(name) {
      return form.querySelector("[name=" + name + "]");
    }

    function value(name) {
      var node = field(name);
      return node ? node.value.trim() : "";
    }

    function currentService() {
      return services.find(function (s) { return s.id === state.serviceId; });
    }

    function showError(message) {
      error.textContent = message || "";
      error.hidden = !message;
    }

    function render() {
      stepItems.forEach(function (item, index) {
        item.classList.toggle("is-reached", index <= state.step);
        if (index === state.step) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
      panels.forEach(function (panel) {
        var visible = Number(panel.dataset.step) === state.step;
        if (visible && panel.hidden) replay(panel, "step-in");
        panel.hidden = !visible;
      });

      form.querySelectorAll("[data-intent]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.intent === state.intent));
      });
      form.querySelectorAll("[data-service]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.service === state.serviceId));
      });
      form.querySelectorAll("[data-payment]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.payment === state.paymentMethod));
      });
      form.querySelectorAll("[data-only]").forEach(function (node) {
        node.hidden = node.dataset.only !== state.intent;
      });

      if (state.intent === "coaching") {
        var service = currentService();
        summary.textContent = (service ? service.name : "Coaching") + ". Only what is needed to confirm the session.";
      } else {
        var count = Number(quantity.value) || 1;
        summary.textContent = count + " " + (count === 1 ? "copy" : "copies") + " of the book.";
      }

      back.hidden = state.step === 0;
      next.hidden = state.step === 2;
      submit.hidden = state.step !== 2;
      submit.disabled = !state.paymentMethod;
    }

    form.addEventListener("click", function (event) {
      var target = event.target.closest("button");
      if (!target || !form.contains(target)) return;
      if (target.dataset.intent) state.intent = target.dataset.intent;
      else if (target.dataset.service) state.serviceId = target.dataset.service;
      else if (target.dataset.payment) state.paymentMethod = target.dataset.payment;
      else return;
      render();
    });

    quantity.addEventListener("input", render);

    back.addEventListener("click", function () {
      showError(null);
      state.step = Math.max(0, state.step - 1);
      render();
    });

    next.addEventListener("click", function () {
      if (state.step === 1) {
        if (value("fullName").length < 2 || value("email").indexOf("@") === -1) {
          showError("Name and a valid email are required before payment.");
          return;
        }
        if (state.intent === "coaching" && !value("preferredDate")) {
          showError("Choose a preferred date.");
          return;
        }
      }
      showError(null);
      state.step = Math.min(2, state.step + 1);
      render();
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var fullName = value("fullName");
      var email = value("email");
      var phone = value("phone");
      var preferredDate = value("preferredDate");
      var note = value("note");
      var qty = Number(value("quantity") || "1");
      var problem = null;

      if (state.intent !== "coaching" && state.intent !== "book") problem = "Choose coaching or the book.";
      else if (fullName.length < 2) problem = "Enter the name for the booking.";
      else if (!EMAIL.test(email)) problem = "Enter a valid email.";
      else if (phone && phone.length < 8) problem = "Phone number looks too short.";
      else if (state.paymentMethod !== "stripe" && state.paymentMethod !== "paypal") problem = "Choose Stripe or PayPal before confirming.";
      else if (state.intent === "coaching" && !currentService()) problem = "Choose a coaching service.";
      else if (state.intent === "coaching" && !preferredDate) problem = "Choose a preferred date.";
      else if (state.intent === "book" && (!Number.isInteger(qty) || qty < 1 || qty > 10)) problem = "Quantity must be between 1 and 10.";

      if (problem) {
        showError(problem);
        return;
      }

      submit.disabled = true;
      submit.textContent = "Sending";
      var record = store.addBooking({
        intent: state.intent,
        serviceId: state.intent === "coaching" ? state.serviceId : null,
        quantity: state.intent === "book" ? qty : 1,
        fullName: fullName,
        email: email,
        phone: phone,
        preferredDate: preferredDate,
        note: note,
        paymentMethod: state.paymentMethod,
      });

      success.querySelector("[data-reference]").textContent = "Reference " + record.id;
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    render();
  }

  /* ---------- Admin preview ---------- */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function initAdmin() {
    var data = readStore();

    document.querySelectorAll("[data-count]").forEach(function (node) {
      var list = data[node.dataset.count];
      node.textContent = String(list ? list.length : 0);
    });

    var bookingList = document.querySelector("[data-admin-bookings]");
    if (bookingList) {
      var services = readJson("services-data") || [];
      var empty = document.querySelector("[data-admin-empty]");
      if (data.bookings.length === 0) {
        empty.hidden = false;
        bookingList.hidden = true;
      } else {
        data.bookings.forEach(function (booking) {
          var service = services.find(function (s) { return s.id === booking.serviceId; });
          var what = booking.intent === "coaching" ? (service ? service.name : "Coaching") : "Book \u00d7 " + booking.quantity;
          var item = el("li", "text-sm");
          item.appendChild(el("p", "semibold", booking.id + " \u00b7 " + booking.fullName));
          item.appendChild(el("p", "muted", what + " \u00b7 " + booking.paymentMethod + " \u00b7 " + booking.email));
          bookingList.appendChild(item);
        });
      }
    }

    var clear = document.querySelector("[data-admin-clear]");
    if (clear) {
      clear.addEventListener("click", function () {
        if (window.confirm("Delete every request saved in this browser?")) {
          writeStore(emptyStore());
          window.location.reload();
        }
      });
    }
  }

  initHeader();
  initExplorer();
  initNewsletter();
  initContact();
  initBooking();
  initAdmin();
})();
