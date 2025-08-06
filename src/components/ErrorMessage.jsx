import React from 'react';

const ErrorMessage = ({ message, onClose }) => {
  return (
    <div className="fixed top-10 left-1/2 transform -translate-x-1/2 bg-red-100 border border-red-400 text-red-800 px-6 py-4 rounded z-50 shadow-md">
      <div className="flex justify-between items-center">
        <div>
          <strong className="font-bold">แจ้งเตือน: </strong>
          <span className="block sm:inline">{message}</span>
        </div>
        <button onClick={onClose} className="ml-4 font-bold text-xl">×</button>
      </div>
    </div>
  );
};

export default ErrorMessage;
