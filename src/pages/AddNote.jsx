import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddNote({ addNote }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const onSubmit = () => {
    if (!title.trim()) return alert('Judul ga boleh kosong, jir!');
    
    addNote({
      id: `notes-${+new Date()}`, 
      title,
      body,
      archived: false,
      createdAt: new Date().toISOString(),
    });

    navigate('/');
  };

  return (
    <div className="app-container">
      <main>
        <header className="main-header">
          <h1>Buat Catatan Baru</h1>
        </header>

        <div className="add-new-page__input">
          <input
            type="text"
            className="add-new-page__input__title"
            placeholder="Judul....."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div
            className="add-new-page__input__body"
            contentEditable
            data-placeholder="Tulis ide catatan"
            onInput={(e) => setBody(e.target.innerHTML)}
          ></div>
        </div>

        <div className="add-new-page__action">
          <button className="action" onClick={onSubmit} title="Simpan Catatan">
            💾
          </button>
        </div>
      </main>
    </div>
  );
}

export default AddNote;