import express from "express";
import routerTasks from "./Routes/tasks.js";
import { logger } from "./Middlewares/loggers.js";

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(logger);
app.use("/tasks", routerTasks);

app.get("/", (req, res) => {
  res.send("Task Manager API...");
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ sucess: false, message: "Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}...`);
});
