const WebSocket = require("ws");

const server = new WebSocket.Server({ port: 3000 });

server.on("connection", socket => {
  console.log("Client connected");

  socket.on("message", message => {
    server.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });
});

console.log("Server running on port 3000");
