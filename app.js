const nav = document.getElementById('mainNav');
const screens = [...document.querySelectorAll('.screen')];
const warningModal = document.getElementById('warningModal');
const sendButton = document.getElementById('sendButton');
const rewriteButton = document.getElementById('rewriteButton');
const applySuggestion = document.getElementById('applySuggestion');
const modalRewrite = document.getElementById('modalRewrite');
const sendAnyway = document.getElementById('sendAnyway');
const mailEditor = document.getElementById('mailEditor');
const rewritePreview = document.getElementById('rewritePreview');

function showScreen(id) {
  screens.forEach((screen) => {
    screen.classList.toggle('active', screen.dataset.screen === id);
  });

  nav.querySelectorAll('.nav-item').forEach((item) => {
    item.classList.toggle('active', item.dataset.screen === id);
  });
}

function openModal() {
  warningModal.classList.add('open');
  warningModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  warningModal.classList.remove('open');
  warningModal.setAttribute('aria-hidden', 'true');
}

function applyRewrite() {
  mailEditor.value = rewritePreview.textContent;
  closeModal();
}

nav.addEventListener('click', (event) => {
  const target = event.target.closest('[data-screen]');
  if (!target) return;
  showScreen(target.dataset.screen);
});

sendButton.addEventListener('click', openModal);
rewriteButton.addEventListener('click', applyRewrite);
applySuggestion.addEventListener('click', applyRewrite);
modalRewrite.addEventListener('click', applyRewrite);
sendAnyway.addEventListener('click', () => {
  closeModal();
  sendButton.textContent = 'Sent';
  sendButton.disabled = true;
  sendButton.classList.remove('btn-primary');
  sendButton.classList.add('btn-ghost');
});

warningModal.addEventListener('click', (event) => {
  if (event.target === warningModal) closeModal();
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});
