import React from 'react';
import Song from './Song';
import './SearchResults.css';
const SearchResults = ({ songs, onAddToLibrary }) => {
  return (
    <div className="search-results">
      <h2 >Search Results</h2>
      {songs.map((song) => (
        <Song
          key={song.id}
          title={song.title}
          artist={song.artist}
          onAddToLibrary={() => onAddToLibrary(song)}
          showAddButton={true}
        />
      ))}
    </div>
  );
};
export default SearchResults;