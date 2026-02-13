import express from "express";
import { WebSocket, WebSocketServer } from "ws";

const app = express();
app.use(express.json());

const wss = new WebSocketServer({ port: 8080 });

let clients: WebSocket[] = [];

wss.on("connection", (ws) => {
  console.log("New WebSocket client connected");

  clients.push(ws);

  ws.on("close", () => {
    
    clients = clients.filter((client) => client !== ws);
  });

  ws.on("error", console.error);
});

app.post("/", (req, res) => {
  const data = req.body;

  console.log("POST received:", data);


  clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });

  res.status(200).json({ message: "sent to clients" });
});

app.listen(3001, () => {
  console.log("HTTP Server running on 3001");
});
