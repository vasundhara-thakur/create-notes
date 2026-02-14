const express = require("express")
const noteModel = require("./model/notes.model")
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.post("/api/notes", async (req, res) => {
    const data = req.body
    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message: "note created successfully"
    })
})

app.get("/api/notes", async (req,res) => {
    const notes = await noteModel.find()

    res.status(200).json({
        message: "note fetched successfully",
        notes
    })
})

app.delete("/api/notes/:id", async (req, res) => {
    const id = req.params.id

    await noteModel.findByIdAndDelete(id)

    res.status(200).json({
        message: "Note deleted successfully"
    })
})

app.patch("/api/notes/:id", async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;

    const updatedNote = await noteModel.findByIdAndUpdate(
      id,
      { title, description },
      { new: true } // returns updated document
    )

    res.status(200).json({
      message: "Note updated successfully",
      note: updatedNote
    })

  })
  
module.exports = app