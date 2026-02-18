import express from "express";
// require("mongoose").config();
import mongoose from "mongoose";
import "dotenv/config";

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_CONNECTION_STRING)

const User = mongoose.model("User", {
  username: { type: String, required: true, unique:true },
  password: { type: String, required: true },
  amount: {type: Number}
});




// * Works
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const user = new User({ username, password });
  await user.save();
  res.status(201).json({ message: "Registration Successful" });
});


// * Works
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username, password });
  if (user) {
    res.json({ message: "Login successful" });
  } else {
    res.status(401).json({ message: "Wrong Credentials" });
  }
});


// ! Needs Work
app.post("/payment", async(req, res) => {
    const {username, password, amount} = req.body;
    const pay = await User.findOne({username, password});
    res.json
    res.status(201).json({message: "Payment done successfully"})
})

app.listen(3001, () => {
  console.log("Server started on port 3001");
});
