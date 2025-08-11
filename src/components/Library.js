import React from 'react';
import Song from './Song';
import './Library.css';

const Library = ({ songs }) => {
  return (
    <div className="library">
      <h2>Library</h2>
      {songs.map((song) => (
        <Song key={song.id} title={song.title} artist={song.artist} />
      ))}
    </div>
  );
};

export default Library;