/* =========================================================
   INDONESIAN FREE MODEL (IFM) — script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* -----------------------------------------------------
     Mobile nav toggle (shared across all pages)
     ----------------------------------------------------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // close menu when a link is tapped (better mobile UX)
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* -----------------------------------------------------
     Request form: validation + FormSubmit submission
     ----------------------------------------------------- */
  var form = document.getElementById('requestForm');
  if (!form) return;

  var submitBtn = document.getElementById('submitBtn');
  var formAlert = document.getElementById('formAlert');
  var nextField = document.getElementById('nextField');

  // Rules for each required / validated field.
  var rules = {
    roblox_username: function (val) {
      return val.trim().length > 0;
    },
    discord_username: function (val) {
      return val.trim().length > 0;
    },
    email: function (val) {
      if (val.trim() === '') return true; // optional
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
    },
    model_name: function (val) {
      return val.trim().length > 0;
    },
    category: function (val) {
      return val.trim().length > 0;
    },
    description: function (val) {
      return val.trim().length >= 20;
    },
    reference_link: function (val) {
      if (val.trim() === '') return true; // optional
      return /^https?:\/\/.+/i.test(val.trim());
    }
  };

  function setFieldError(name, hasError) {
    var wrapper = form.querySelector('[data-field="' + name + '"]');
    if (!wrapper) return;
    wrapper.classList.toggle('has-error', hasError);
  }

  function validateField(name) {
    var el = form.elements[name];
    if (!el || !rules[name]) return true;
    var valid = rules[name](el.value);
    setFieldError(name, !valid);
    return valid;
  }

  function validateForm() {
    var allValid = true;
    Object.keys(rules).forEach(function (name) {
      var fieldValid = validateField(name);
      if (!fieldValid) allValid = false;
    });
    return allValid;
  }

  function showAlert(show) {
    formAlert.classList.toggle('is-visible', show);
  }

  // live-validate on blur / change so errors clear as the user fixes them
  Object.keys(rules).forEach(function (name) {
    var el = form.elements[name];
    if (!el) return;
    var eventType = (el.tagName === 'SELECT') ? 'change' : 'input';
    el.addEventListener(eventType, function () {
      if (form.querySelector('[data-field="' + name + '"]').classList.contains('has-error')) {
        validateField(name);
      }
    });
    el.addEventListener('blur', function () {
      validateField(name);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var isValid = validateForm();

    if (!isValid) {
      showAlert(true);
      var firstError = form.querySelector('.field.has-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    showAlert(false);

    // Make sure FormSubmit redirects back to this project's success page
    // regardless of which domain the site is deployed on.
    try {
      nextField.value = new URL('success.html', window.location.href).href;
    } catch (err) {
      nextField.value = 'success.html';
    }

    // Show loading state, then hand off to FormSubmit.
    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');
    form.classList.add('is-loading');

    // Small delay so the loading state is visible before navigation.
    window.setTimeout(function () {
      form.submit();
    }, 500);
  });

});
