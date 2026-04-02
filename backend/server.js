require("dotenv").config({ path: "../.env" }); // ✅ ADD THIS LINE AT TOP

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ MIDDLEWARE
app.use(
  cors({
    origin: "*",
  }),
);
app.use(express.json());

// ✅ PORT
const PORT = process.env.PORT || 3000;

// 🔍 DEBUG (add this temporarily)
console.log("MONGO URI:", process.env.MONGO_URI);

// ✅ MONGODB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ SCHEMA
const empSchema = new mongoose.Schema({
  name: String,
  empid: String,
  email: String,
  joining_date: String,
  department: String,
  role: String,
  isDeleted: { type: Boolean, default: false },
});

const Employee = mongoose.model("Employee", empSchema);

// ✅ ROUTES
app.post("/employees", async (req, res) => {
  const emp = new Employee(req.body);
  await emp.save();
  res.json(emp);
});

app.get("/employees", async (req, res) => {
  const data = await Employee.find({ isDeleted: false });
  res.json(data);
});

app.put("/employees/:id", async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

app.delete("/employees/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id)
  isDeleted: true;
  res.json({ message: "Deleted" });
});
// app.delete("/employees/:id", async (req, res) => {
//   await Employee.findByIdAndUpdate(req.params.id, {
//     isDeleted: true,
//   });
//   res.json({ message: "Marked as deleted" });
// });

app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
