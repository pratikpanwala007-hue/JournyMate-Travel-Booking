import React from 'react';

export default function CustomButton({ label, onClick, variant = 'primary', type = 'button', disabled = false }) {
  return (
    <button type={type} className={`btn btn-${variant} shadow-sm px-4`} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}