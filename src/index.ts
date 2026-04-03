import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import asyncHandler from "express-async-handler";
import mainRoutes from "./routes/routes";

import { load } from "ts-dotenv";
import HttpException from "./models/http-exception.model";
import routes from "./routes/routes";
import { Server, Socket, Server as SocketIOServer } from "socket.io";
import bodyParser from "body-parser";
const fileUpload = require("express-fileupload");

const app = express();

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));

app.use(
  cors({
    origin: "*",
  })
);

app.use(fileUpload());

app.use(express.json());
app.use(routes);
app.use(express.static("public"));
app.use("/api", mainRoutes);

const env = load({ PORT: Number });
const port = env.PORT || 8081;

app.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    res.status(200).json({ status: "Welcome" });
  })
);

app.use(
  (
    err: Error | HttpException,
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    // @ts-ignore
    if (err && err.errorCode) {
      // @ts-ignore
      res.status(res.statusCode).json({
        statusCode: res.statusCode,
        status: "Failed",
        method: req.method,
        message: err.message,
        data: {},
      });
    } else if (err) {
      res.status(res.statusCode).json({
        statusCode: res.statusCode,
        status: "Failed",
        method: req.method,
        message: err.message,
        data: {},
      });
    }
  }
);

const server = app.listen(port, () => {
  console.info(`server up on port ${port}`);
});

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const onlineUsers: Map<string, string> = new Map();

io.on("connection", (socket: Socket) => {
  socket.on("add-user", (userId: string) => {
    console.log("users added", userId);
    onlineUsers.set(userId, socket.id);
  });

  socket.on("send-msg", (data: { to: string; msg: string }) => {
    console.log("sending messag", data);
    const sendUserSocket = onlineUsers.get(data.to);
    if (sendUserSocket) {
      console.log("sending..");
      socket.to(sendUserSocket).emit("msg-receive", data);
    }
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
    // You might want to remove the user from onlineUsers when they disconnect
  });
});
