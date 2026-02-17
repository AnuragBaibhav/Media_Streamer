import React from 'react';

const Watch = () => {
  // This would use videoId from route params in a real app
  return (
    <div className="p-4 flex flex-col items-center bg-black min-h-screen">
      <div className="w-full max-w-3xl aspect-video bg-black mb-4 flex items-center justify-center rounded-lg border border-zinc-800">
        <span className="text-white text-xl">Video Player Placeholder</span>
      </div>
      <div className="w-full max-w-3xl">
        <h1 className="text-2xl font-bold mb-2 text-white">Video Title</h1>
        <p className="text-gray-400 mb-4">
          Channel Name • 1M views • 1 day ago
        </p>
        <p className="text-gray-300">Video description goes here...</p>
      </div>
    </div>
  );
};

export default Watch;
