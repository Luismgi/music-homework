
import './App.css';
import Header from './components/Header';
import Library from './components/Library';
import SearchResults from './components/SearchResults';
import Song from './components/Song';
import React, { useState, useEffect } from 'react';

function App() {

   const [searchResults, setSearchResults] = useState([
    { id: 1, title: 'El Jefe', artist: 'Shakira' },
    { id: 2, title: 'Baby Hello', artist: 'Rauw Alejandro' },
    { id: 3, title: 'El Merengue', artist: 'Manuel Turizo' },
    { id: 4, title: 'Cupido', artist: 'Tini' },
  ]);
  const [librarySongs, setLibrarySongs] = useState([]);

  const handleAddToLibrary = (song) => {
    if (!librarySongs.some((s) => s.id === song.id)) {
      setLibrarySongs([...librarySongs, song]);
    }
  };
 // para detectar cambios en la biblioteca
   useEffect(() => {
    console.log('La biblioteca ha sido actualizada:', librarySongs);
  }, [librarySongs]);


  return (
    <div className="max-w-md mx-auto mt-10">
      <Header />

      <SearchResults songs={searchResults} onAddToLibrary={handleAddToLibrary} />

      <Library songs={librarySongs} />
    </div>
  );
};

export default App;
