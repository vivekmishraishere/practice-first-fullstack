const express = require ("express");
const notesModel = require ("./models/note.models")
const cors = require('cors');

const app = express();
const path = require('path');


app.use(express.json());
app.use(cors());
app.use(express.static("./public/dist"))

app.post("/api/notes", async(req, res)=> {
    const {title, description} = req.body;

    const note = await notesModel.create({
        title, description
    })

    res.status(201).json({
        message: "Note Created Successfully",
        note
    })
})


app.get("/api/notes", async(req, res)=> {
    const notes = await notesModel.find();

    res.status(200).json({
        message: "Notes fetched sucessfully",
        notes
    })
})


app.delete("/api/notes/:id", async(req, res)=> {
    const id = req.params.id
    console.log(id);

    const note = await notesModel.findByIdAndDelete(id);

    res.status(200).json({
        message: 'Note deleted successfully',
        
    })

})


app.patch("/api/notes/:id", async (req, res) => {
  const id = req.params.id;
  const { title, description } = req.body;

  const note = await notesModel.findByIdAndUpdate(id, { title, description });

  res.status(200).json({
    message: "Note Updated sucessfully",
  });
});

app.use('*name', (req, res) => {
    res.sendFile(path.join(__dirname, "..", "/public/dist/index.html")
    );
})

console.log(__dirname);

module.exports = app;