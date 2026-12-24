/**
 * Page behaviours (no libraries): hero slider, scroll animations, tabs, filters, monthly plans,
 * the gift basket on a campaign page, donor sorting, gallery viewer, OTP boxes, membership form.
 *
 * Each init function looks for its own data-* attribute, so it only does something on pages that use it.
 * Layout.jsx calls initSite() after every page change and calls the function it returns before the next one,
 * which removes the listeners and timers again.
 */
export function initSite() {
  var cleanups = [];

  /** addEventListener that is undone when the page changes. */
  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, options);
    cleanups.push(function () { target.removeEventListener(type, handler, options); });
  }

  /** setInterval that is stopped when the page changes. */
  function every(handler, ms) {
    var id = setInterval(handler, ms);
    cleanups.push(function () { clearInterval(id); });
  }


  var formatNumber = function (n) { return Number(n).toLocaleString('en-IN'); };
  var formatINR = function (n) { return '₹' + formatNumber(n); };

  /** Mark one button in a group as active (class + aria-pressed). */
  function setActive(buttons, active) {
    buttons.forEach(function (button) {
      var on = button === active;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* ------------------------------------------------------------------ *
   * Hero photos: cross-fade automatically, no buttons
   * ------------------------------------------------------------------ */
  function initSlider() {
    document.querySelectorAll('[data-slider]').forEach(function (slider) {
      var slides = Array.from(slider.querySelector('[data-slider-track]').children);
      var dots = slider.querySelectorAll('.slider__dots i');
      var interval = Number(slider.dataset.interval) || 5000;
      var index = 0;

      if (slides.length < 2) return;

      every(function () {
        index = (index + 1) % slides.length;
        slides.forEach(function (slide, i) { slide.classList.toggle('is-active', i === index); });
        dots.forEach(function (dot, i) { dot.classList.toggle('is-active', i === index); });
      }, interval);
    });
  }

  /* ------------------------------------------------------------------ *
   * Scroll animations: [data-reveal] elements get the class "is-in"
   * the first time they come into view (styles are in style.css)
   * ------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (item) { item.classList.add('is-in'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (item) { observer.observe(item); });

    cleanups.push(function () { observer.disconnect(); });
  }

  /* ------------------------------------------------------------------ *
   * Tabs: buttons [data-tab="x"] show the panel [data-tab-panel="x"]
   * inside the same [data-tabs-scope]
   * ------------------------------------------------------------------ */
  function initTabs() {
    document.querySelectorAll('[data-tabs-scope]').forEach(function (scope) {
      var buttons = Array.from(scope.querySelectorAll('[data-tab]'));
      var panels = scope.querySelectorAll('[data-tab-panel]');

      buttons.forEach(function (button) {
        listen(button, 'click', function () {
          setActive(buttons, button);
          panels.forEach(function (panel) { panel.hidden = panel.dataset.tabPanel !== button.dataset.tab; });
        });
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Campaigns page: filter the cards by cause
   * ------------------------------------------------------------------ */
  function initCauseFilter() {
    var root = document.querySelector('[data-cause-filter]');
    if (!root) return;

    var buttons = Array.from(root.querySelectorAll('[data-cause-button]'));
    var cards = root.querySelectorAll('[data-cause]');
    var countText = root.querySelector('[data-cause-count]');
    var empty = root.querySelector('[data-cause-empty]');

    buttons.forEach(function (button) {
      listen(button, 'click', function () {
        var cause = button.dataset.causeButton;
        var shown = 0;

        setActive(buttons, button);
        cards.forEach(function (card) {
          var match = cause === 'all' || card.dataset.cause === cause;
          card.hidden = !match;
          if (match) shown += 1;
        });

        countText.textContent = 'Showing ' + shown + (shown === 1 ? ' campaign' : ' campaigns') + ' in ' + button.textContent.trim();
        empty.hidden = shown !== 0;
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Home page: monthly giving plans
   * ------------------------------------------------------------------ */
  function initMonthlyPlans() {
    var root = document.querySelector('[data-monthly]');
    if (!root) return;

    var plans = Array.from(root.querySelectorAll('[data-plan]'));
    var labels = root.querySelectorAll('[data-plan-label]');
    var impact = root.querySelector('[data-plan-impact]');
    var link = root.querySelector('[data-plan-link]');

    plans.forEach(function (plan) {
      listen(plan, 'click', function () {
        setActive(plans, plan);
        labels.forEach(function (label) { label.textContent = plan.dataset.label; });
        impact.textContent = plan.dataset.impact;
        link.href = link.dataset.base + plan.dataset.amount;
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Campaign page: kits + extra amount = "Your gift" total
   * ------------------------------------------------------------------ */
  function initCampaign() {
    var root = document.querySelector('[data-campaign]');
    if (!root) return;

    var kits = Array.from(root.querySelectorAll('[data-kit]'));
    var chips = Array.from(root.querySelectorAll('[data-amount-chip]'));
    var amountInput = root.querySelector('[data-amount-input]');
    var linesBox = root.querySelector('[data-basket-lines]');
    var emptyText = root.querySelector('[data-basket-empty]');
    var kitCountText = root.querySelector('[data-kit-count]');
    var totals = root.querySelectorAll('[data-total]');
    var donateButton = root.querySelector('[data-donate]');
    var checkout = root.querySelector('[data-checkout]');
    var fieldAmount = root.querySelector('[data-field-amount]');
    var fieldItems = root.querySelector('[data-field-items]');

    var quantities = {};                       // { kitId: quantity }
    var amount = Number(amountInput.value) || 0; // extra donation amount

    function addLine(label, value) {
      var line = document.createElement('div');
      var name = document.createElement('span');
      var price = document.createElement('strong');
      line.className = 'gift__line';
      name.textContent = label;
      price.textContent = formatINR(value);
      line.appendChild(name);
      line.appendChild(price);
      linesBox.appendChild(line);
    }

    function render() {
      var total = amount;
      var kitCount = 0;

      linesBox.textContent = '';

      kits.forEach(function (kit) {
        var qty = quantities[kit.dataset.id] || 0;
        kit.querySelector('[data-kit-add]').hidden = qty > 0;
        kit.querySelector('[data-kit-stepper]').hidden = qty === 0;
        kit.querySelector('[data-kit-qty]').textContent = qty;
        kit.classList.toggle('is-selected', qty > 0);

        if (qty > 0) {
          var lineTotal = qty * Number(kit.dataset.price);
          addLine(qty + ' × ' + kit.dataset.name, lineTotal);
          total += lineTotal;
          kitCount += qty;
        }
      });

      if (amount > 0) addLine('Donation amount', amount);

      chips.forEach(function (chip) {
        var on = Number(chip.dataset.amountChip) === amount;
        chip.classList.toggle('is-active', on);
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      kitCountText.textContent = kitCount + (kitCount === 1 ? ' kit' : ' kits');
      emptyText.hidden = total > 0;
      totals.forEach(function (el) { el.textContent = formatINR(total); });
      donateButton.disabled = total === 0;

      // Values sent to donate.php (the server re-calculates the total from these)
      fieldAmount.value = amount;
      fieldItems.value = JSON.stringify(quantities);
    }

    kits.forEach(function (kit) {
      var id = kit.dataset.id;
      var change = function (delta) {
        quantities[id] = Math.max(0, (quantities[id] || 0) + delta);
        if (quantities[id] === 0) delete quantities[id];
        render();
      };
      listen(kit.querySelector('[data-kit-add]'), 'click', function () { change(1); });
      listen(kit.querySelector('[data-kit-plus]'), 'click', function () { change(1); });
      listen(kit.querySelector('[data-kit-minus]'), 'click', function () { change(-1); });
    });

    // Clicking the selected chip again removes the extra amount
    chips.forEach(function (chip) {
      listen(chip, 'click', function () {
        var value = Number(chip.dataset.amountChip);
        amount = value === amount ? 0 : value;
        amountInput.value = amount;
        render();
      });
    });

    listen(amountInput, 'input', function () {
      amount = Math.max(0, Math.floor(Number(amountInput.value) || 0));
      render();
    });

    listen(donateButton, 'click', function () {
      checkout.hidden = false;
      checkout.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      checkout.querySelector('input[name="name"]').focus({ preventScroll: true });
    });

    render();
  }

  /* ------------------------------------------------------------------ *
   * Campaign page: donors list, Recent / Most generous
   * ------------------------------------------------------------------ */
  function initDonorSort() {
    document.querySelectorAll('[data-donors]').forEach(function (root) {
      var buttons = Array.from(root.querySelectorAll('[data-donor-sort]'));
      var list = root.querySelector('[data-donor-list]');
      var rows = Array.from(list.children);

      buttons.forEach(function (button) {
        listen(button, 'click', function () {
          var top = button.dataset.donorSort === 'top';

          setActive(buttons, button);
          rows
            .slice()
            .sort(function (a, b) {
              return top ? Number(b.dataset.amount) - Number(a.dataset.amount) : Number(a.dataset.order) - Number(b.dataset.order);
            })
            .forEach(function (row, i) {
              row.querySelector('[data-donor-note]').textContent = top ? 'Top supporter #' + (i + 1) : row.dataset.note;
              list.appendChild(row);
            });
        });
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Dashboard: filter the donation timeline (All / Monthly / One-time)
   * ------------------------------------------------------------------ */
  function initPaymentFilter() {
    var root = document.querySelector('[data-pay-filter]');
    if (!root) return;

    var buttons = Array.from(root.querySelectorAll('[data-pay-button]'));
    var items = root.querySelectorAll('[data-pay-type]');
    var countText = root.querySelector('[data-pay-count]');
    var empty = root.querySelector('[data-pay-empty]');

    buttons.forEach(function (button) {
      listen(button, 'click', function () {
        var type = button.dataset.payButton;
        var shown = 0;

        setActive(buttons, button);
        items.forEach(function (item) {
          var match = type === 'all' || item.dataset.payType === type;
          item.hidden = !match;
          if (match) shown += 1;
        });

        countText.textContent = shown + (shown === 1 ? ' donation' : ' donations') + ' shown';
        empty.hidden = shown !== 0;
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Gallery: category filter + photo viewer (lightbox)
   * ------------------------------------------------------------------ */
  function initGallery() {
    var root = document.querySelector('[data-gallery]');
    var box = document.querySelector('[data-lightbox]');
    if (!root || !box) return;

    var buttons = Array.from(root.querySelectorAll('[data-gallery-button]'));
    var items = Array.from(root.querySelectorAll('[data-gallery-item]'));
    var countText = root.querySelector('[data-gallery-count]');
    var image = box.querySelector('[data-lightbox-image]');
    var title = box.querySelector('[data-lightbox-title]');
    var current = 0;

    var visible = function () { return items.filter(function (item) { return !item.hidden; }); };

    function show(index) {
      var list = visible();
      if (!list.length) return;
      current = (index + list.length) % list.length;
      image.src = list[current].dataset.src;
      image.alt = list[current].dataset.title;
      title.textContent = list[current].dataset.title;
    }

    buttons.forEach(function (button) {
      listen(button, 'click', function () {
        var category = button.dataset.galleryButton;
        setActive(buttons, button);
        items.forEach(function (item) { item.hidden = category !== 'all' && item.dataset.category !== category; });
        var shown = visible().length;
        countText.textContent = shown + (shown === 1 ? ' photo' : ' photos');
      });
    });

    items.forEach(function (item) {
      listen(item, 'click', function () {
        show(visible().indexOf(item));
        box.showModal();
      });
    });

    listen(box.querySelector('[data-lightbox-prev]'), 'click', function () { show(current - 1); });
    listen(box.querySelector('[data-lightbox-next]'), 'click', function () { show(current + 1); });
    listen(box.querySelector('[data-lightbox-close]'), 'click', function () { box.close(); });
    listen(box, 'click', function (event) { if (event.target === box) box.close(); });
    listen(box, 'keydown', function (event) {
      if (event.key === 'ArrowLeft') show(current - 1);
      if (event.key === 'ArrowRight') show(current + 1);
    });
  }

  /* ------------------------------------------------------------------ *
   * Login: move between the six OTP boxes while typing
   * ------------------------------------------------------------------ */
  function initOtp() {
    document.querySelectorAll('[data-otp]').forEach(function (group) {
      var inputs = Array.from(group.querySelectorAll('input'));

      inputs.forEach(function (input, i) {
        listen(input, 'input', function () {
          input.value = input.value.replace(/\D/g, '').slice(-1);
          if (input.value && inputs[i + 1]) inputs[i + 1].focus();
        });

        listen(input, 'keydown', function (event) {
          if (event.key === 'Backspace' && !input.value && inputs[i - 1]) inputs[i - 1].focus();
        });

        // Pasting the whole code fills all six boxes
        listen(input, 'paste', function (event) {
          var digits = (event.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, inputs.length);
          if (!digits) return;
          event.preventDefault();
          inputs.forEach(function (box, n) { box.value = digits[n] || ''; });
          inputs[Math.min(digits.length, inputs.length) - 1].focus();
        });
      });

      if (inputs[0]) inputs[0].focus();
    });
  }

  /* ------------------------------------------------------------------ *
   * Membership form: picking a plan fills the amount and validity,
   * and "Choose this plan" on a plan card selects it in the form
   * ------------------------------------------------------------------ */
  function initMembership() {
    document.querySelectorAll('[data-mem-form]').forEach(function (form) {
      var select = form.querySelector('[data-mem-plan]');
      var amount = form.querySelector('[data-mem-amount]');
      var validity = form.querySelector('[data-mem-validity]');

      function fill() {
        var option = select.options[select.selectedIndex];
        amount.value = option.dataset.amount || '';
        validity.value = option.dataset.validity || '';
      }

      listen(select, 'change', fill);
      fill();

      var scope = form.closest('[data-page]') || document;
      scope.querySelectorAll('[data-mem-choose]').forEach(function (button) {
        listen(button, 'click', function (event) {
          event.preventDefault();
          select.value = button.dataset.memChoose;
          fill();
          form.scrollIntoView({ behavior: 'smooth', block: 'start' });
          form.querySelector('input[name="name"]').focus({ preventScroll: true });
        });
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Membership page opened as /membership?plan=patron: select that plan
   * ------------------------------------------------------------------ */
  function initPlanFromAddress() {
    var plan = new URLSearchParams(window.location.search).get('plan');
    var select = document.querySelector('[data-mem-plan]');
    if (!plan || !select) return;
    if (!Array.from(select.options).some(function (option) { return option.value === plan; })) return;
    select.value = plan;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  initSlider();
  initReveal();
  initTabs();
  initCauseFilter();
  initMonthlyPlans();
  initCampaign();
  initDonorSort();
  initPaymentFilter();
  initGallery();
  initOtp();
  initMembership();
  initPlanFromAddress();

  return function () {
    cleanups.forEach(function (cleanup) { cleanup(); });
  };
}
