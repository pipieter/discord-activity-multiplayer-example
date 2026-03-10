const url = "http://localhost:5000";
const socket = new WebSocket(url);

socket.onmessage = function (event) {
  const messagesDiv = document.getElementById("messages");
  messagesDiv.innerHTML += `<div>${event.data}</div>`;
  messagesDiv.scrollTop = messagesDiv.scrollHeight; // Auto scroll
};

document.getElementById("sendButton").onclick = function () {
  const input = document.getElementById("messageInput");
  socket.send(input.value);
  input.value = "";
};
