import React, { useState } from 'react';

function TVShows() {
  const [tvShows, setTvShows] = useState([]);
  const [newTvShow, setNewTvShow] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);

  const handleAdd = () => {
    if (!newTvShow.trim()) return;
    if (editingIndex !== null) {
      const updated = [...tvShows];
      updated[editingIndex] = newTvShow;
      setTvShows(updated);
      setEditingIndex(null);
    } else {
      setTvShows([...tvShows, newTvShow]);
    }
    setNewTvShow('');
  };

  const handleEdit = (index) => {
    setNewTvShow(tvShows[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    const updated = tvShows.filter((_, i) => i !== index);
    setTvShows(updated);
  };

  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-4">TV Shows</h1>
      <div className="flex mb-4">
        <input
          type="text"
          value={newTvShow}
          onChange={(e) => setNewTvShow(e.target.value)}
          placeholder="Enter a TV show"
          className="p-2 rounded text-black flex-grow"
        />
        <button
          onClick={handleAdd}
          className="ml-2 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
        >
          {editingIndex !== null ? 'Update' : 'Add'}
        </button>
      </div>
      <ul>
        {tvShows.map((show, index) => (
          <li key={index} className="flex justify-between items-center mb-2">
            <span>{show}</span>
            <div>
              <button
                onClick={() => handleEdit(index)}
                className="mr-2 px-2 py-1 bg-yellow-500 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(index)}
                className="px-2 py-1 bg-red-600 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TVShows;
