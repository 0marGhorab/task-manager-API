import fs from "fs";
import path from "path";

const filePath = path.resolve("Data", "tasks.json");

export const readTasks = () => {
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error: " + err);
    return [];
  }
};

export const writeTasks = (tasks) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2), "utf-8");
  } catch (err) {
    console.error("Error: " + err);
  }
};
