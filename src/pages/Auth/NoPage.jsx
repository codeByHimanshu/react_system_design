import React from "react";
import { Link } from "react-router-dom";

function NoPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-blue-600">404</h1>

        <h2 className="mt-4 text-3xl font-semibold text-gray-800">
          Oops! Page Not Found
        </h2>

        <p className="mt-3 text-gray-600 max-w-md mx-auto">
          The page you are looking for might have been removed, renamed,
          or is temporarily unavailable.
        </p>

        <div className="mt-8">
          <Link
            to="/signin"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
          >
            Go to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

export default NoPage;