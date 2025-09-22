let chatBox = document.getElementById("chat-box");

// Cargar mensajes desde localStorage
let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];
renderMessages();

function sendMessage() {
  let username = document.getElementById("username").value.trim();
  let message = document.getElementById("message").value.trim();

  if (!username || !message) {
    alert("Completa tu nombre y mensaje ❗");
    return;
  }

  let newMessage = {
    user: username,
    text: message,
    time: new Date().toLocaleTimeString()
  };

  messages.push(newMessage);
  localStorage.setItem("chatMessages", JSON.stringify(messages));

  renderMessages();

  document.getElementById("message").value = "";
}

function renderMessages() {
  chatBox.innerHTML = "";
  messages.forEach(msg => {
    let div = document.createElement("div");
    div.className = "message";
    div.innerHTML = `<strong>${msg.user}</strong>: ${msg.text} <small>(${msg.time})</small>`;
    chatBox.appendChild(div);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}
