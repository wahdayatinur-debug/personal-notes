import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import parser from 'html-react-parser';
import { showFormattedDate } from '../utils/index';

function Detail({ notes, onDelete, onArchive }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const note = notes.find(n => String(n.id) === id);

  if (!note) return (
    <div className="app-container">
      <main><p>Catatan ga ketemu, jir. Typo URL?</p></main>
    </div>
  );

  return (
    <div className="app-container">
      <main>
        <div className="detail-page">
          <Link to="/" className="detail-page__back">← Kembali</Link>
          <h1 className="detail-page__title">{note.title}</h1>
          <p className="detail-page__createdAt">
            {showFormattedDate(note.createdAt)}
          </p>
          <div className="detail-page__body">
            {parser(note.body)}
          </div>
        </div>


        <div className="detail-page__action">
          <button
            className="action"
            title="Hapus Catatan"
            style={{ backgroundColor: '#EF5350' }}
            onClick={() => {
              if(window.confirm('Yakin mau hapus?')) {
                onDelete(note.id);
                navigate('/');
              }
            }}
          >
            🗑
          </button>
          <button
            className="action"
            title={note.archived ? 'Buka dari Arsip' : 'Arsipkan'}
            onClick={() => onArchive(note.id)}
          >
            {note.archived ? '↩️' : '📦'}
          </button>
        </div>
      </main>
    </div>
  );
}

export default Detail;