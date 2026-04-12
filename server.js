const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

io.on("connection", (socket) => {

  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    socket.roomId = roomId;
  });

  socket.on("video-action", (data) => {
    socket.to(socket.roomId).emit("video-action", data);
  });

  // WebRTC için sinyal
  socket.on("signal", (data) => {
    socket.to(socket.roomId).emit("signal", data);
  });

});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log("Çalışıyor:", PORT));
