import React from 'react';

const WatchHistory = ({ history, onDelete }) => (
  <div className="mt-4">
    <h3 className="text-white text-lg mb-2">Watch History</h3>
    {history.length === 0 ? (
      <div className="text-gray-400 text-sm">No watch history</div>
    ) : (
      history.map((item, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between p-2 bg-zinc-800 rounded mb-1"
        >
          <span className="text-white text-sm">{item}</span>
          <button
            className="text-red-400 text-xs ml-2"
            onClick={() => onDelete(idx)}
          >
            Delete
          </button>
        </div>
      ))
    )}
  </div>
);

export default WatchHistory;
