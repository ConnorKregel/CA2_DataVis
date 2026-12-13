

document.addEventListener('DOMContentLoaded', function () {

  /* 
      Dynamic
  */
  const projects = document.querySelectorAll('.project-item');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const resultCount = document.getElementById('resultCount');
  let yearFilter = 'all';

  function updateProjects() {
    let shown = 0;

    projects.forEach(function (card) {
      const visible = yearFilter === 'all' || card.dataset.year === yearFilter;
      card.classList.toggle('d-none', !visible);
      if (visible) shown++;
    });

    resultCount.textContent = 'Showing ' + shown + ' of ' + projects.length + ' projects';
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      yearFilter = button.dataset.filter;

      // highlighting the button its hovering on
      filterButtons.forEach(function (b) {
        const isActive = b === button;
        b.classList.toggle('active', isActive);
        b.classList.toggle('btn-dark', isActive);
        b.classList.toggle('btn-outline-dark', !isActive);
        b.setAttribute('aria-pressed', isActive);
      });

      updateProjects();
    });
  });

  updateProjects();

  /*Resuable modal*/
  const projectModal = document.getElementById('projectModal');
  projectModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    document.getElementById('projectModalTitle').textContent = button.dataset.title;
    document.getElementById('projectModalYear').textContent = button.dataset.year;
    document.getElementById('projectModalDescription').textContent = button.dataset.description;
    document.getElementById('projectModalTech').textContent = button.dataset.tech;
    const image = document.getElementById('projectModalImage');
    image.src = button.dataset.image;
    image.alt = 'Illustration of ' + button.dataset.title;
  });



  /*contact form validation */
  const form = document.getElementById('contactForm');
  const messageBox = document.getElementById('message');
  const charCount = document.getElementById('charCount');

  function updateCharCount() {
    charCount.textContent = messageBox.value.length + ' / ' + messageBox.maxLength;
  }
  messageBox.addEventListener('input', updateCharCount);

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();               // stop the page reloading
      const feedback = document.getElementById('formSuccess');
      feedback.classList.add('d-none');
      form.classList.add('was-validated');

      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const values = new FormData(form);
      const firstName = String(values.get('fullName')).trim().split(/\s+/)[0];
      const subject = String(values.get('subject')).toLowerCase();
      feedback.textContent = 'Thanks, ' + firstName + '! Your message about "' + subject +
        '" passed validation. This is a front-end demo, so no email was sent.';
      feedback.classList.remove('d-none');

      form.reset();
      form.classList.remove('was-validated');
      updateCharCount();
      feedback.focus();
    });
  }


  /* light and dark theme*/
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  function applyTheme(theme) {
    root.setAttribute('data-bs-theme', theme);
    const dark = theme === 'dark';
    themeToggle.innerHTML = dark
      ? '<i class="bi bi-sun" aria-hidden="true"></i>'
      : '<i class="bi bi-moon-stars" aria-hidden="true"></i>';
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('portfolio-theme'); } catch (e) { /* storage blocked */ }
  if (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches) savedTheme = 'dark';
  applyTheme(savedTheme || 'light');

  themeToggle.addEventListener('click', function () {
    const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch (e) { /* ignore */ }
  });



  /* contact modal*/
  const copyButton = document.getElementById('copyEmail');
  const copyStatus = document.getElementById('copyStatus');
  copyButton.addEventListener('click', function () {
    const email = document.getElementById('modalEmail').textContent;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(function () {
        copyStatus.textContent = 'Email copied to clipboard.';
      }).catch(function () {
        copyStatus.textContent = 'Could not copy – my email is ' + email;
      });
    } else {
      copyStatus.textContent = 'My email is ' + email;
    }
  });
  document.getElementById('contactModal').addEventListener('hidden.bs.modal', function () {
    copyStatus.textContent = '';
  });


  /* small stuff*/
  // closes the mobile menu after a link is chosen
  const menu = document.getElementById('mainMenu');
  document.querySelectorAll('#mainMenu .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (menu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // back-to-top button appears after scrolling down
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', function () {
    backToTop.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });

  // footer year
  document.getElementById('year').textContent = new Date().getFullYear();
});
