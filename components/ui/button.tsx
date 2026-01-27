'use client';

import React from 'react';

interface ClientButtonProps {
  className?: string;
  onClick: () => void;
  children: React.ReactNode;
}

const ClientButton: React.FC<ClientButtonProps> = ({ className, onClick, children }) => {
  return (
    <button className={`${className ?? ''} bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600`} onClick={onClick}>
      {children}
    </button>
  );
};

export default ClientButton;