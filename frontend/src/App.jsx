import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [editData, setEditData] = useState({
    title: "",
    description: ""
  });

  function fetchNotes() {
    axios.get("http://localhost:3000/api/notes")
      .then((res) => {
        setNotes(res.data.notes);
      });
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  function handleNoteCreation(e) {
    e.preventDefault();

    const { title, description } = e.target.elements;

    axios.post("http://localhost:3000/api/notes", {
      title: title.value,
      description: description.value
    })
    .then(() => {
      e.target.reset();
      fetchNotes();
    });
  }

  function handleNoteDelete(noteId) {
    axios.delete("http://localhost:3000/api/notes/" + noteId)
      .then(() => {
        fetchNotes();
      });
  }

  function handleNoteUpdate(noteId) {
    axios.patch("http://localhost:3000/api/notes/" + noteId, editData)
      .then(() => {
        setEditingId(null);
        fetchNotes();
      });
  }

  return (
    <div className="bg-black min-h-screen w-full flex justify-between items-start p-5">

      <form
        className="w-80 bg-gray-500 rounded p-4 flex flex-col gap-3"
        onSubmit={handleNoteCreation}
      >
        <input
          className="bg-white p-2"
          name="title"
          type="text"
          placeholder="Enter Title"
          required
        />

        <input
          className="bg-white p-2"
          name="description"
          type="text"
          placeholder="Enter Description"
          required
        />

        <button className="bg-yellow-500 text-white py-2 rounded">
          Create Note
        </button>
      </form>

      <div className="flex flex-wrap gap-4 w-[70%]">

        {notes.map((note) => {
          const isEditing = editingId === note._id;

          return (
            <div key={note._id} className="bg-gray-700 text-white p-4 rounded w-60">

              {isEditing ? (
                <>
                  <input
                    className="p-1 mb-2 w-full"
                    value={editData.title}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                  />

                  <input
                    className="p-1 mb-2 w-full"
                    value={editData.description}
                    onChange={(e) =>
                      setEditData({ ...editData, description: e.target.value })
                    }
                  />

                  <button
                    className="bg-green-600 px-3 py-1 mr-2 rounded"
                    onClick={() => handleNoteUpdate(note._id)}
                  >
                    Save
                  </button>

                  <button
                    className="bg-gray-500 px-3 py-1 rounded"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-lg font-bold">{note.title}</h2>
                  <p className="mb-3">{note.description}</p>

                  <button
                    className="bg-red-600 px-3 py-1 mr-2 rounded"
                    onClick={() => handleNoteDelete(note._id)}
                  >
                    Delete
                  </button>

                  <button
                    className="bg-blue-600 px-3 py-1 rounded"
                    onClick={() => {
                      setEditingId(note._id);
                      setEditData({
                        title: note.title,
                        description: note.description
                      });
                    }}
                  >
                    Edit
                  </button>
                </>
              )}
            </div>
          );
        })}

      </div>
    </div>
  );
}

export default App;
