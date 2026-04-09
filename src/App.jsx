import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { getAllNotes } from './utils/local-data'; 
import Home from './pages/home.jsx';
import Detail from './pages/detail.jsx';
import AddNote from './pages/AddNote.jsx';
import Archived from './pages/Archived.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  const [notes, setNotes] = useState(getAllNotes());

  const addNote = (note) => {
    setNotes([...notes, note]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const toggleArchive = (id) => {
    setNotes(notes.map(n => n.id === id ? { ...n, archived: !n.archived } : n));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home notes={notes} />} />
        <Route path="/notes/:id" element={<Detail notes={notes} onDelete={deleteNote} onArchive={toggleArchive} />} />
        <Route path="/archived" element={<Archived notes={notes} onDelete={deleteNote} onArchive={toggleArchive} />} />
        <Route path="/notes/new" element={<AddNote addNote={addNote} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;