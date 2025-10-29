import React from "react";

export default function ReturnDetailModal({ returnItem, onClose }) {
  if (!returnItem) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] max-w-md">
        <h2 className="text-xl font-semibold mb-4">Return Details</h2>
        <p><strong>Customer:</strong> {returnItem.name}</p>
        <p><strong>Email:</strong> {returnItem.email}</p>
        <p><strong>Reason:</strong> {returnItem.reason}</p>
        <p><strong>Status:</strong> {returnItem.status}</p>
        {returnItem.image && (
          <img
            src={URL.createObjectURL(returnItem.image)}
            alt="Product"
            className="w-full mt-3 rounded-md border"
          />
        )}
        <button
          onClick={onClose}
          className="mt-5 bg-[#6F3B75] hover:bg-[#5A2E60] text-white px-4 py-2 rounded-md w-full"
        >
          Close
        </button>
      </div>
    </div>
  );
}
