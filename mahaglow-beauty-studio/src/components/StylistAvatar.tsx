/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IMAGES } from '../data';

interface StylistAvatarProps {
  avatarId: string; // 'emma' | 'sophia' | 'solivia' | 'mia'
  className?: string;
}

export default function StylistAvatar({ avatarId, className = 'w-32 h-32' }: StylistAvatarProps) {
  // Determine the translation based on which quadrant of the 2x2 grid the person occupies
  let positionClass = '';
  
  switch (avatarId.toLowerCase()) {
    case 'emma':
      positionClass = 'top-0 left-0'; // Top-left
      break;
    case 'sophia':
      positionClass = 'top-0 -left-full'; // Top-right
      break;
    case 'solivia':
      positionClass = '-top-full left-0'; // Bottom-left
      break;
    case 'mia':
      positionClass = '-top-full -left-full'; // Bottom-right
      break;
    default:
      positionClass = 'top-0 left-0';
  }

  return (
    <div className={`relative overflow-hidden rounded-full border-2 border-accent/60 shadow-ambient ${className}`} id={`avatar-${avatarId}`}>
      <img
        src={IMAGES.team}
        alt={`${avatarId} profile`}
        referrerPolicy="no-referrer"
        className={`absolute max-w-none w-[200%] h-[200%] object-cover ${positionClass} transition-transform duration-500 hover:scale-110`}
      />
    </div>
  );
}
