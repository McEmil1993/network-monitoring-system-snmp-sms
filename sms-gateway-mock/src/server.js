const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express();
const port = Number(process.env.PORT || 8090);
const messages = [];

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("combined"));

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "sms-gateway-mock",
    totalMessages: messages.length
  });
});

app.get("/api/messages", (_req, res) => {
  res.json(messages);
});

app.post("/api/messages", (req, res) => {
  const { phoneNumber, message } = req.body;

  if (!phoneNumber || !message) {
    return res.status(400).json({
      success: false,
      message: "phoneNumber and message are required"
    });
  }

  const record = {
    id: messages.length + 1,
    phoneNumber,
    message,
    acceptedAt: new Date().toISOString(),
    provider: "mock"
  };

  messages.unshift(record);

  return res.status(202).json({
    success: true,
    provider: "mock",
    record
  });
});

app.listen(port, () => {
  console.log(`SMS mock gateway listening on port ${port}`);
});
