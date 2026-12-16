/**
 * GR MEDICAL ABROAD - INTERACTIVE SCRIPTS
 * Mobile navigation, Country Finder & Budget Calculator, FAQ Accordion, WhatsApp Lead Form
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. MOBILE NAVIGATION TOGGLE
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

  if (mobileToggleBtn && mobileNavDrawer) {
    mobileToggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = mobileNavDrawer.classList.toggle('open');
      mobileToggleBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close when clicking nav links inside drawer
    mobileNavDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNavDrawer.classList.remove('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on click outside
    document.addEventListener('click', function (e) {
      if (!mobileNavDrawer.contains(e.target) && !mobileToggleBtn.contains(e.target)) {
        mobileNavDrawer.classList.remove('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNavDrawer.classList.contains('open')) {
        mobileNavDrawer.classList.remove('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 1B. DESKTOP NAVIGATION DROPDOWNS (Hover, Click & Touch)
  document.querySelectorAll('.nav-item.has-dropdown').forEach(function (item) {
    const toggle = item.querySelector('.nav-link');

    item.addEventListener('mouseenter', function () {
      item.classList.add('dropdown-active');
      if (toggle) toggle.setAttribute('aria-expanded', 'true');
    });

    item.addEventListener('mouseleave', function () {
      item.classList.remove('dropdown-active');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });

    if (toggle) {
      toggle.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const wasOpen = item.classList.contains('dropdown-active');
        
        // Close all other dropdowns
        document.querySelectorAll('.nav-item.has-dropdown').forEach(function (other) {
          other.classList.remove('dropdown-active');
          const ot = other.querySelector('.nav-link');
          if (ot) ot.setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
          item.classList.add('dropdown-active');
          toggle.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item.has-dropdown')) {
      document.querySelectorAll('.nav-item.has-dropdown').forEach(function (item) {
        item.classList.remove('dropdown-active');
        const toggle = item.querySelector('.nav-link');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // 2. INTERACTIVE DESTINATION & ELIGIBILITY CALCULATOR
  const budgetSelect = document.getElementById('calcBudget');
  const neetSelect = document.getElementById('calcNeet');
  const prefSelect = document.getElementById('calcPref');
  const resultCards = document.querySelectorAll('.finder-results-grid .result-card');
  const filterResetBtn = document.getElementById('calcResetBtn');

  function filterDestinations() {
    if (!resultCards.length) return;

    const selectedBudget = budgetSelect ? budgetSelect.value : 'all';
    const selectedNeet = neetSelect ? neetSelect.value : 'all';
    const selectedPref = prefSelect ? prefSelect.value : 'all';

    let visibleCount = 0;

    resultCards.forEach(function (card) {
      const cardBudgets = card.getAttribute('data-budget') || '';
      const cardNeet = card.getAttribute('data-neet') || '';
      const cardPrefs = card.getAttribute('data-pref') || '';

      const matchBudget = (selectedBudget === 'all') || cardBudgets.includes(selectedBudget);
      const matchNeet = (selectedNeet === 'all') || cardNeet.includes(selectedNeet);
      const matchPref = (selectedPref === 'all') || cardPrefs.includes(selectedPref);

      if (matchBudget && matchNeet && matchPref) {
        card.style.display = 'block';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    const noResultMsg = document.getElementById('finderNoResults');
    if (noResultMsg) {
      noResultMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  if (budgetSelect) budgetSelect.addEventListener('change', filterDestinations);
  if (neetSelect) neetSelect.addEventListener('change', filterDestinations);
  if (prefSelect) prefSelect.addEventListener('change', filterDestinations);
  if (filterResetBtn) {
    filterResetBtn.addEventListener('click', function () {
      if (budgetSelect) budgetSelect.value = 'all';
      if (neetSelect) neetSelect.value = 'all';
      if (prefSelect) prefSelect.value = 'all';
      filterDestinations();
    });
  }

  // 3. FAQ ACCORDION & SEARCH
  const faqItems = document.querySelectorAll('.faq-item');
  const faqSearchInput = document.getElementById('faqSearch');

  faqItems.forEach(function (item) {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', function () {
        const isCurrentActive = item.classList.contains('active');
        // Close all other items for clean accordion behavior
        faqItems.forEach(function (other) {
          other.classList.remove('active');
          const btn = other.querySelector('.faq-question');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
        if (!isCurrentActive) {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  if (faqSearchInput) {
    faqSearchInput.addEventListener('input', function () {
      const query = this.value.toLowerCase().trim();
      faqItems.forEach(function (item) {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // 4. INTERACTIVE CHIP SELECTOR & WHATSAPP FORM
  const interestChips = document.querySelectorAll('.chip-btn');
  const hiddenInterestInput = document.getElementById('interestedProgram');
  const leadForm = document.getElementById('leadCounselingForm') || document.getElementById('f');

  if (interestChips.length && hiddenInterestInput) {
    interestChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        interestChips.forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        hiddenInterestInput.value = this.getAttribute('data-value') || this.textContent.trim();
      });
    });
  }

  if (leadForm) {
    leadForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameInput = document.getElementById('leadName') || document.getElementById('n');
      const phoneInput = document.getElementById('leadPhone') || document.getElementById('p');
      const progInput = hiddenInterestInput || document.getElementById('leadInterest') || document.getElementById('i');
      const msgInput = document.getElementById('leadMsg') || document.getElementById('m');
      const neetScore = document.getElementById('leadNeetScore');

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const program = progInput ? progInput.value : 'MBBS Abroad';
      const score = neetScore && neetScore.value ? neetScore.value.trim() : 'Not specified';
      const message = msgInput ? msgInput.value.trim() : 'Looking for physician-led counselling.';

      if (!name || !phone) {
        alert('Please provide your name and contact phone number.');
        return;
      }

      const whatsappText = `Hello GR Medical Abroad Team,
I would like to book a free counselling session.
*Name:* ${name}
*Phone:* ${phone}
*Interested in:* ${program}
*NEET Score/Status:* ${score}
*Notes/Questions:* ${message}`;

      const waUrl = 'https://wa.me/918076012126?text=' + encodeURIComponent(whatsappText);
      window.open(waUrl, '_blank');

      // Feedback display
      const feedbackAlert = document.getElementById('formFeedbackAlert');
      if (feedbackAlert) {
        feedbackAlert.style.display = 'block';
        feedbackAlert.innerHTML = `<strong>Thank you, ${name}!</strong> Opening WhatsApp to connect directly with our counselling desk.`;
      }
    });
  }
});
