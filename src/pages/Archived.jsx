
import React from 'react';
import { Link } from 'react-router-dom';
import parser from 'html-react-parser';
import { showFormattedDate } from '../utils/index';


function Archived({ notes, onArchive, onDelete }) {
  const archivedNotes = notes.filter(n => n.archived);

  if (archivedNotes.length === 0) {
    return (
      <div className="app-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '20px', color: 'var(--text-grey)' }}>Arsip kosong 📦</p>
          <Link to="/" style={{ marginTop: '16px', display: 'inline-block', color: 'var(--primary-color)', fontWeight: 'bold' }}>
            ← Kembali ke Catatan Utama
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <main>
        <header className="main-header">
           <Link to="/" style={{ position: 'absolute', left: 0, textDecoration: 'none', color: 'var(--primary-color)' }}>← Kembali</Link>
           <h1>Arsip Catatan</h1>
        </header>

        <div className="notes-list">
          {archivedNotes.map(note => (
            <div key={note.id} className="note-item">
              <h3 className="note-item__title">
                <Link to={`/notes/${note.id}`}>{note.title}</Link>
              </h3>
              <p className="note-item__createdAt">{showFormattedDate(note.createdAt)}</p>
              <div className="note-item__body">
                {parser(note.body)}
              </div>
              
              <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                <button 
                  className="action-button-mini" // Lu bisa tambah style mini di CSS
                  style={{ padding: '5px 10px', cursor: 'pointer', borderRadius: '8px', border: '1px solid var(--primary-color)', background: 'transparent', color: 'var(--primary-color)' }}
                  onClick={() => onArchive(note.id)}
                >
                  ↩️ Pindahkan ke Aktif
                </button>
                <button 
                  style={{ padding: '5px 10px', cursor: 'pointer', borderRadius: '8px', border: 'none', background: '#EF5350', color: 'white' }}
                  onClick={() => onDelete(note.id)}
                >
                  🗑 Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Archived;