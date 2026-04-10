const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/jobtracker")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const JobSchema = new mongoose.Schema({
  company: String,
  role: String,
  status: String
});

const Job = mongoose.model("Job", JobSchema);

app.get("/jobs", async (req,res)=>{
  const jobs = await Job.find();
  res.json(jobs);
});

app.post("/jobs", async (req,res)=>{
  const job = new Job(req.body);
  await job.save();
  res.json(job);
});

app.delete("/jobs/:id", async (req,res)=>{
  await Job.findByIdAndDelete(req.params.id);
  res.json("deleted");
});

app.listen(5001, ()=>{
  console.log("Server running on port 5001");
});