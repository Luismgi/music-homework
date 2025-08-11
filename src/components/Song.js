    import React from 'react';
    import './Song.css';


  const Song = ({ title, artist, onAddToLibrary, showAddButton = false}) => {
  return (
    <div className="song">
      <div >
        <h3 >{title}</h3>
        <p >{artist}</p>
      </div>
      {showAddButton && (
        <button onClick={onAddToLibrary}>
          Agregar a mi biblioteca
        </button>
      )}
      
    </div>
  );
};



export default Song;