const mongoose = require ('mongoose');

const noteSchema = new mongoose.Schema({
    title: String,
    description: String,
})


const notesModel = mongoose.model("shortNotes", noteSchema);

module.exports = notesModel;