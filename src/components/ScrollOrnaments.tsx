import React from 'react';

interface ScrollOrnamentsProps {
  isOpen: boolean;
}

export const ScrollOrnaments: React.FC<ScrollOrnamentsProps> = ({ isOpen }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {/* Clean Modern Champagne-Gold Outer Hairline Frame */}
      <div
        className={`absolute inset-[10px] sm:inset-[14px] border border-[#c69f52]/65 transition-opacity duration-500 ${
          isOpen ? 'opacity-100' : 'opacity-45'
        }`}
      />
      <div
        className={`absolute inset-[14px] sm:inset-[18px] border border-[#c69f52]/25 transition-opacity duration-500 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
