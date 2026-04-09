import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import parser from 'html-react-parser';
import { showFormattedDate } from '../utils/index'; 

function Home({ notes }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

 
  const activeNotes = notes.filter(note =>
    !note.archived &&
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div className="app-container">
      <main>
    
        <header className="main-header">
          <h1>Daftar Catatan</h1>
          <nav className="navigation">
            <ul>
              <li>
                <Link to="/archived">Arsip 📦</Link>
              </li>
            </ul>
          </nav>
        </header>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Cari berdasarkan judul..."
            value={keyword}
            onChange={(e) => setSearchParams({ keyword: e.target.value })}
          />
        </div>

        {activeNotes.length === 0 ? (
          <div className="notes-list-empty">
            <p>Tidak ada catatan aktif. Buat baru atau cek arsip.</p>
          </div>
        ) : (
          <div className="notes-list">
            {activeNotes.map(note => (
              <div key={note.id} className="note-item">
                <h3 className="note-item__title">
                  <Link to={`/notes/${note.id}`}>{note.title}</Link>
                </h3>
               
                <p className="note-item__createdAt">
                  {showFormattedDate(note.createdAt)}
                </p>
                <div className="note-item__body">
                  {parser(note.body)}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="homepage__action">
          <Link to="/notes/new">
            <button className="action" title="Tambah Catatan">＋</button>
          </Link>
        </div>
      </main>
    </div>
  );
}

export default Home;