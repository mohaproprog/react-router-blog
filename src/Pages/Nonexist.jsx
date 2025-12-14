import React from 'react';
import { useNavigate } from 'react-router-dom';

function Nonexist() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white px-4">
      <h1 className="text-9xl font-extrabold mb-4 drop-shadow-lg">404</h1>
      <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">Oops! Page not found</h2>
      <p className="text-lg md:text-xl mb-6 text-center max-w-md">
        The page you are looking for doesn’t exist or has been moved. Don’t worry, you can go back to the homepage.
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-white text-purple-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 transition"
      >
        Go Back Home
      </button>
    </div>
  );
}

export default Nonexist;
