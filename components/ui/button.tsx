'use client';

import React from 'react';

interface ClientButtonProps {
  onClick: () => void;
}

const ClientButton: React.FC<ClientButtonProps> = ({ onClick }) => {
  return <button onClick={onClick}>remove</button>;
};

export default ClientButton;