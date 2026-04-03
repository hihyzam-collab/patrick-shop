/* ===========================
   BACKGROUND VIDEO — seamless crossfade loop
=========================== */
const bgVid1 = document.getElementById('bgVid1');
const bgVid2 = document.getElementById('bgVid2');
const heroOverlay = document.querySelector('.hero__overlay');
const FADE_BEFORE = 1.5; // seconds before end to start crossfade

if (bgVid1 && bgVid2) {
  let active = bgVid1;
  let standby = bgVid2;
  let crossfading = false;

  bgVid1.addEventListener('loadedmetadata', () => {
    bgVid1.playbackRate = 0.65;
    standby.load();
  });

  bgVid2.addEventListener('loadedmetadata', () => {
    bgVid2.playbackRate = 0.65;
  });

  function checkCrossfade() {
    if (!active.duration || crossfading) return;
    const remaining = active.duration - active.currentTime;

    if (remaining <= FADE_BEFORE) {
      crossfading = true;

      // Запускаем второй видео и плавно меняем — overlay НЕ трогаем
      standby.currentTime = 0;
      standby.play().catch(() => {});
      standby.style.opacity = '1';
      active.style.opacity = '0';

      setTimeout(() => {
        active.pause();
        active.currentTime = 0;

        const tmp = active;
        active = standby;
        standby = tmp;

        crossfading = false;
      }, FADE_BEFORE * 1000);
    }
  }

  bgVid1.addEventListener('timeupdate', checkCrossfade);
  bgVid2.addEventListener('timeupdate', checkCrossfade);
}

/* ===========================
   ANIMATED COUNTERS
=========================== */
const counters = document.querySelectorAll('.stat__num[data-count]');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const step = Math.ceil(target / (duration / 16));
    let current = 0;

    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current < target) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

counters.forEach(el => counterObserver.observe(el));

/* ===========================
   FAQ ACCORDION
=========================== */
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq__q.open').forEach(b => {
    b.classList.remove('open');
    b.nextElementSibling.classList.remove('open');
  });

  // Open clicked if it was closed
  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}

/* ===========================
   SCROLL REVEAL
=========================== */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* ===========================
   MODAL — TRAINING FORM
=========================== */
const modalOverlay = document.getElementById('modalOverlay');
const trainingForm = document.getElementById('trainingForm');
const modalSuccess = document.getElementById('modalSuccess');

function openModal() {
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  trainingForm.style.display = 'flex';
  modalSuccess.classList.remove('visible');
  // Reset form
  trainingForm.reset();
}

function closeModal(e) {
  if (e && e.target !== modalOverlay) return;
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function submitForm(e) {
  e.preventDefault();
  const name  = document.getElementById('name').value.trim();
  const age   = document.getElementById('age').value;
  const goal  = document.getElementById('goal').value;

  // Build telegram message text (for display only — real sending needs backend)
  const goalLabels = {
    for_self:   'Для личного гардероба',
    for_resale: 'Для продажи',
    both:       'Для себя и для продажи',
  };

  console.log('Новая заявка:', { name, age, goal: goalLabels[goal] });

  // Show success state
  trainingForm.style.display = 'none';
  modalSuccess.classList.add('visible');
}

/* ===========================
   MODAL — ASSORTMENT
=========================== */
const assortmentOverlay = document.getElementById('assortmentOverlay');

function openAssortment() {
  assortmentOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAssortment(e) {
  if (e && e.target !== assortmentOverlay) return;
  assortmentOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ===========================
   ESC to close any modal
=========================== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modalOverlay.classList.remove('active');
    assortmentOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
});
