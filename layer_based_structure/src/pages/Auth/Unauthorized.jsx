import React from "react";
import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-10 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-100 mb-6">
          <span className="text-4xl font-bold text-red-600">401</span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Access Denied
        </h1>

        <p className="text-slate-600 mb-8 leading-relaxed">
          You do not have permission to access this page. Please sign in with
          the appropriate account or contact your administrator if you believe
          this is an error.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/signin"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Sign In
          </Link>

          <Link
            to="/"
            className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Unauthorized;