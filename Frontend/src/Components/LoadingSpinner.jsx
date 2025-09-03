import React from 'react';

function LoadingSpinner() {
  return (
    <div className="fixed top-[50%] left-[50%] flex justify-center items-center">
      <div className="animate-spin rounded-full h-[100px] w-[100px] border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );
}

export default LoadingSpinner;