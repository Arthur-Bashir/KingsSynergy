/* KingsSynergy — shared interactions. No dependencies. */
(function () {
  'use strict';

  /* ---------- Footer year ---------- */
  var yearNodes = document.querySelectorAll('[data-year]');
  yearNodes.forEach(function (node) { node.textContent = String(new Date().getFullYear()); });

  /* ---------- Mobile navigation drawer ---------- */
  var toggle = document.querySelector('[data-menu-toggle]');
  var drawer = document.querySelector('[data-drawer]');
  var backdrop = document.querySelector('[data-drawer-backdrop]');
  var closeButton = document.querySelector('[data-drawer-close]');
  var lastFocused = null;

  function focusableElements() {
    if (!drawer) return [];
    return Array.prototype.slice.call(
      drawer.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
    );
  }

  function openDrawer() {
    if (!drawer || !backdrop || !toggle) return;
    lastFocused = document.activeElement;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    // Wait until the drawer is actually visible before moving focus.
    window.setTimeout(function () {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      var first = focusableElements()[0];
      if (first) first.focus();
    }, 60);
  }

  function closeDrawer() {
    if (!drawer || !backdrop || !toggle) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  if (toggle && drawer && backdrop) {
    toggle.addEventListener('click', function () {
      if (toggle.getAttribute('aria-expanded') === 'true') closeDrawer();
      else openDrawer();
    });
    backdrop.addEventListener('click', closeDrawer);
    if (closeButton) closeButton.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (event) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (event.key === 'Escape') {
        closeDrawer();
        return;
      }
      if (event.key !== 'Tab') return;
      var items = focusableElements();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // Close after choosing a destination on small screens.
    drawer.addEventListener('click', function (event) {
      if (event.target.closest('a[href]')) closeDrawer();
    });

    var desktopQuery = window.matchMedia('(min-width: 1060px)');
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', function (event) {
        if (event.matches && toggle.getAttribute('aria-expanded') === 'true') closeDrawer();
      });
    }
  }

  /* ---------- Subtle scroll reveal ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* ---------- Enquiry form: validation + mailto fallback ----------
     There is no backend. The form validates locally and opens the visitor's
     email application with a prepared message. Nothing is silently "sent".
     Replace the submit handler with a fetch() call when an endpoint exists. */
  var form = document.querySelector('[data-enquiry-form]');
  if (form) {
    var status = form.querySelector('[data-form-status]');

    function setError(field, message) {
      var errorNode = form.querySelector('[data-error-for="' + field.name + '"]');
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        if (errorNode) errorNode.textContent = message;
      } else {
        field.removeAttribute('aria-invalid');
        if (errorNode) errorNode.textContent = '';
      }
    }

    function validateField(field) {
      var value = (field.value || '').trim();
      var message = '';
      if (field.hasAttribute('required') && !value) {
        message = 'This field is required.';
      } else if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = 'Enter a valid email address.';
      } else if (field.name === 'message' && value.length > 0 && value.length < 10) {
        message = 'Please add a little more detail (at least 10 characters).';
      }
      setError(field, message);
      return !message;
    }

    var fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));

    // Pre-select an area of interest when arriving from a division page.
    var requestedInterest = new URLSearchParams(window.location.search).get('interest');
    if (requestedInterest) {
      var interestField = form.querySelector('select[name="interest"]');
      if (interestField) {
        Array.prototype.forEach.call(interestField.options, function (option) {
          if (option.value === requestedInterest || option.textContent.trim() === requestedInterest) {
            interestField.value = option.value;
          }
        });
      }
    }

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var valid = true;
      var firstInvalid = null;
      fields.forEach(function (field) {
        if (!validateField(field)) {
          valid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!valid) {
        if (status) status.textContent = 'Please correct the highlighted fields before continuing.';
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var data = new FormData(form);
      var lines = [
        'Full name: ' + (data.get('name') || ''),
        'Email: ' + (data.get('email') || ''),
        'Telephone: ' + (data.get('telephone') || 'Not supplied'),
        'Organisation: ' + (data.get('organisation') || 'Not supplied'),
        'Area of interest: ' + (data.get('interest') || ''),
        '',
        'Message:',
        data.get('message') || ''
      ];

      var subject = 'Website enquiry — ' + (data.get('interest') || 'General enquiry');
      var mailto = 'mailto:Kingssynergy@gmail.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));

      if (status) {
        status.textContent = 'Your email application should open with the enquiry prepared. If it does not, please email Kingssynergy@gmail.com directly.';
      }
      window.location.href = mailto;
    });
  }

  /* ---------- CMS-ready news renderer ----------
     window.KS_NEWS is defined in assets/js/news.js. Keeping the data separate
     means a future CMS/API can populate the same render function. */
  var newsMount = document.querySelector('[data-news-list]');
  if (newsMount && Array.isArray(window.KS_NEWS) && window.KS_NEWS.length) {
    var newsEmpty = document.querySelector('[data-news-empty]');
    if (newsEmpty) newsEmpty.hidden = true;
    newsMount.classList.add('has-articles');
    newsMount.insertAdjacentHTML('beforeend', window.KS_NEWS.map(function (item) {
      var article = document.createElement('article');
      article.className = 'division-card';
      var date = document.createElement('p');
      date.className = 'eyebrow';
      date.textContent = item.date || '';
      var title = document.createElement('h3');
      title.textContent = item.title || '';
      var summary = document.createElement('p');
      summary.textContent = item.summary || '';
      article.appendChild(date);
      article.appendChild(title);
      article.appendChild(summary);
      if (item.url) {
        var link = document.createElement('a');
        link.className = 'btn btn--text';
        link.href = item.url;
        link.textContent = 'Read update';
        article.appendChild(link);
      }
      return article.outerHTML;
    }).join(''));
  }
})();
