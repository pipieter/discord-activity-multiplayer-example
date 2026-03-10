const BACKEND_URL = "https://backend-placeholder.trycloudflare.com";

let url;

// Check if currently being hosted in discord as a discord activity
// If so, we have to use the local /server proxy, as set-up by discord
// (see the README on how to do this)
if (location.host.includes(".discordsays.com")) {
  url = "/server";
} else {
  // This is the URL to the backend server
  url = BACKEND_URL;
}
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
