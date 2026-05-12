import express from "express";

const app = express();

app.get("/find", (req, res) => {
  res.send("Did you find out");
});

app.listen(3000, () => {
  console.log("This is running on port 3000");
});
