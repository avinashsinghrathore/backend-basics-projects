const express = require("express");
const noteModel = require("./models/note.model");

const app = express();
app.use(express.json());

const notes = [];

app.post("/notes", async (req, res) => {
  const data = await req.body;
  noteModel.create({
    title: data.title,
    description: data.description,
  });
  res.status(201).json({
    message: "Notes created",
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "All notes fetched successfully",
    notes: notes,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findOneAndDelete({
    _id: id,
  });
  res.status(200).json({
    message: "Note deleted successfully",
  });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const description = req.body.description;
  await noteModel.findOneAndUpdate({ _id: id }, { description: description });
  res.status(200).json({
    message: "Notes updated successfully",
  });
});

// app.post("/notes", (req, res) => {
//   notes.push(req.body);
//   res.status(201).json({
//     message: "notes created successfully",
//   });
// });

// app.get("/notes", (req, res) => {
//   res.status(200).json({
//     message: "notes fetched successfully",
//     notes: notes,
//   });
// });

// app.delete("/notes/:index", (req, res) => {
//   const index = req.params.index;
//   delete notes[index];
//   res.status(200).json({
//     message: "notes deleted successfully",
//   });
// });

// app.patch("/notes/:index", (req, res) => {
//   const index = req.params.index;
//   const description = req.body.description;
//   notes[index].description = description;
//   res.status(200).json({
//     message: "notes updated successfully",
//   });
// });
module.exports = app;
