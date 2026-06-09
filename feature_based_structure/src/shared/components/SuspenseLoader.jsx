import React from "react";

function SuspenseLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-4xl space-y-6">
        <div className="animate-pulse bg-white rounded-2xl shadow-sm p-6 space-y-4">
          <div className="h-8 w-1/3 bg-gray-200 rounded-md"></div>

 <div className="text-center text-gray-500 text-sm font-medium">
          Loading content...
        </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="border border-gray-100 rounded-xl p-4 space-y-3"
              >
                <div className="h-40 bg-gray-200 rounded-lg"></div>
                <div className="h-5 w-3/4 bg-gray-200 rounded"></div>
                <div className="h-4 w-full bg-gray-200 rounded"></div>
                <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>

       
      </div>
    </div>
  );
}

export default SuspenseLoader;