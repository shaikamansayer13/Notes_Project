import React from "react";
import { useState } from "react";
import "./App.css";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState([]);

  function submithandler(e) {
    e.preventDefault();
    const copyTask = [...tasks];
    copyTask.push({ title: title, details: details });
    setTasks(copyTask);
    setTitle("");
    setDetails("");
  }

  const deleteNote = (idx) => {
    const copyTask = [...tasks];
    copyTask.splice(idx, 1);
    setTasks(copyTask);
  }; 

  return (
    <div className="app">
      <form
        className="note-form"
        onSubmit={(e) => {
          submithandler(e);
        }}
      >
        <h1 className="form-heading">Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="input-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="input-details"
          placeholder="Write Details Here"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        ></textarea>

        <button type="submit" className="add-btn">
          Add Note
        </button>
      </form>

      <div className="notes-section">
        <h1 className="notes-heading">Recent Notes</h1>

        <div className="notes-container">
          {tasks.length === 0 && (
            <div className="empty-state">
              No notes yet — add your first note!
            </div>
          )}

          {tasks.map((elem, idx) => (
            <div key={idx} className="note-card">
              <div className="note-card-inner">
                <h3 className="note-title">{elem.title || "Untitled"}</h3>
                <p className="note-details">{elem.details || "—"}</p>
              </div>
              <button onClick={() => deleteNote(idx)} className="delete-btn"> 
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
