const WebSocket = require("ws");

const server = new WebSocket.Server({ port: process.env.PORT || 3000 });

server.on("connection", (ws) => {
  ws.on("message", (message) => {
    try {
      const data = JSON.parse(message);

      // Broadcast cho tất cả client
      server.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(data));
        }
      });

    } catch (e) {
      console.log("Invalid JSON");
    }
  });
});

console.log("CloudLink server running");
