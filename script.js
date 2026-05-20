const buttons = document.querySelectorAll('[data-screen]');
const navButtons = document.querySelectorAll('.nav-btn');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const chatWindow = document.querySelector('.chat-window');

function switchScreen(id) {
  document.querySelectorAll('.screen').forEach((screen) => {
    screen.classList.remove('active');
  });

  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
  }

  navButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.screen === id);
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    switchScreen(button.dataset.screen);
  });
});

sendBtn?.addEventListener('click', () => {
  const text = chatInput?.value.trim();
  if (!text) return;

  const message = document.createElement('div');
  message.className = 'chat-message sent';
  message.textContent = text;
  chatWindow.appendChild(message);
  chatInput.value = '';
  chatWindow.scrollTop = chatWindow.scrollHeight;
});

chatInput?.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    sendBtn.click();
  }
});

switchScreen('splash');
