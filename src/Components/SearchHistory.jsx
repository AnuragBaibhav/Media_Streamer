import React from 'react';

const SearchHistory = ({ history, onDelete, onSelect }) => (
  <div className="absolute bg-white shadow rounded w-full mt-1 z-10">
    {history.length === 0 ? (
      <div className="p-2 text-gray-500 text-sm">No search history</div>
    ) : (
      history.map((item, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between p-2 hover:bg-gray-100"
        >
          <span className="cursor-pointer" onClick={() => onSelect(item)}>
            {item}
          </span>
          <button
            className="text-red-500 text-xs ml-2"
            onClick={() => onDelete(idx)}
          >
            Delete
          </button>
        </div>
      ))
    )}
  </div>
);

export default SearchHistory;
