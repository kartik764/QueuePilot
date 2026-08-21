const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth");
const apiRoutes = require("./routes/apiKeys");
const jobsRouter = require("./routes/jobs");

app.use("/api/auth", authRoutes);
app.use("/api/keys", apiRoutes);
app.use("/api/job", jobsRouter);

app.get("/", (req, res) => {
  res.send({
    message: "Queuepilot api is running!",
  });
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`QueuePilot API running on port ${port}`);
});
