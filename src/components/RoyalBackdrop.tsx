import React from 'react';
import { RosePetals } from './RosePetals';

export const RoyalBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden select-none bg-[#e7ddd0] z-0"
    >
      {/* Sunlit champagne-linen table flatlay with fresh eucalyptus & baby's breath sprigs */}
      <img
        src="/src/assets/images/walima_babysbreath_backdrop_1796915505161.jpg"
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover scale-[1.02]"
      />

      {/* Soft natural light center wash so the invitation card stands out effortlessly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 68% at 50% 48%, rgba(250, 244, 235, 0.34) 0%, rgba(232, 221, 206, 0.16) 62%, rgba(44, 36, 26, 0.16) 100%)',
        }}
      />

      <RosePetals />
    </div>
  );
};
