(() => {
  const messagesEl = document.getElementById('messages');
  const formEl = document.getElementById('composer');
  const inputEl = document.getElementById('message-input');
  const fixedBotReply = "Thanks for your message! I'm a demo bot with a fixed response.";

  function createMessageElement({ role, text }) {
    const wrapper = document.createElement('div');
    wrapper.className = `message message--${role}`;

    if (role === 'bot') {
      const avatar = document.createElement('div');
      avatar.className = 'message__avatar';
      avatar.textContent = '🤖';
      wrapper.appendChild(avatar);
    }

    const bubble = document.createElement('div');
    bubble.className = 'message__bubble';
    bubble.textContent = text;
    wrapper.appendChild(bubble);

    return wrapper;
  }

  function appendMessage({ role, text }) {
    const node = createMessageElement({ role, text });
    messagesEl.appendChild(node);
    scrollToBottom();
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function autoresize() {
    inputEl.style.height = 'auto';
    inputEl.style.height = `${inputEl.scrollHeight}px`;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const text = inputEl.value.trim();
    if (!text) return;

    appendMessage({ role: 'user', text });
    inputEl.value = '';
    autoresize();

    // Simulate latency for realism
    setTimeout(() => {
      appendMessage({ role: 'bot', text: fixedBotReply });
    }, 400);
  }

  // Seed with a greeting
  appendMessage({ role: 'bot', text: 'Hi! Ask me anything. I will reply with a fixed message for now.' });

  // Events
  formEl.addEventListener('submit', handleSubmit);
  inputEl.addEventListener('input', autoresize);

  // Enter to send, Shift+Enter for newline
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      formEl.requestSubmit();
    }
  });

  // Initial autoresize
  autoresize();
})();


