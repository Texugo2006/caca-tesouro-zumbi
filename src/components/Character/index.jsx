import { motion } from 'framer-motion';
import { characterAnimations } from '../../animations/variants';

// SVG avatar components for each character
const avatars = {
  kael: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Body */}
      <rect x="30" y="60" width="40" height="45" rx="5" fill={customization?.outfitColor || '#8B0000'} />
      {/* Cape */}
      <path d="M25,65 L15,110 L85,110 L75,65" fill={color} opacity="0.7" />
      {/* Head */}
      <circle cx="50" cy="45" r="22" fill="#FDBCB4" />
      {/* Hair */}
      <path d="M28,38 Q50,15 72,38 Q72,28 50,22 Q28,28 28,38Z" fill={customization?.hairColor || '#2C1810'} />
      {/* Eyes */}
      <circle cx="43" cy="44" r="3.5" fill="#1a1a2e" />
      <circle cx="57" cy="44" r="3.5" fill="#1a1a2e" />
      <circle cx="44" cy="43" r="1" fill="white" />
      <circle cx="58" cy="43" r="1" fill="white" />
      {/* Mouth */}
      <path d="M44,54 Q50,58 56,54" stroke="#c0756b" strokeWidth="1.5" fill="none" />
      {/* Scar */}
      <line x1="60" y1="40" x2="65" y2="50" stroke="#c0756b" strokeWidth="1.5" />
      {/* Sword */}
      <rect x="72" y="30" width="4" height="50" rx="1" fill="#888" />
      <rect x="65" y="50" width="18" height="4" rx="2" fill="#F4C542" />
      <circle cx="74" cy="28" r="4" fill={color} />
      {/* Belt */}
      <rect x="28" y="78" width="44" height="6" rx="2" fill="#F4C542" opacity="0.8" />
    </svg>
  ),

  shadow: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Dark aura */}
      <ellipse cx="50" cy="100" rx="35" ry="8" fill={color} opacity="0.3" />
      {/* Body/robe */}
      <path d="M20,60 L30,110 L70,110 L80,60 Q65,70 50,68 Q35,70 20,60Z" fill={customization?.outfitColor || '#1A0030'} />
      {/* Head */}
      <circle cx="50" cy="42" r="20" fill="#FDBCB4" />
      {/* Mask lower half */}
      <rect x="32" y="48" width="36" height="18" rx="4" fill="#1A0030" opacity="0.9" />
      {/* Hair/hood */}
      <path d="M30,38 Q50,18 70,38 L68,28 Q50,16 32,28Z" fill={customization?.hairColor || '#0d0d1a'} />
      {/* Glowing eyes */}
      <ellipse cx="43" cy="42" rx="4" ry="3" fill={color} />
      <ellipse cx="57" cy="42" rx="4" ry="3" fill={color} />
      <ellipse cx="43" cy="42" rx="2" ry="1.5" fill="white" opacity="0.8" />
      <ellipse cx="57" cy="42" rx="2" ry="1.5" fill="white" opacity="0.8" />
      {/* Throwing stars */}
      <polygon points="88,30 90,24 92,30 98,28 93,33 95,39 90,35 85,39 87,33 82,28" fill="#888" />
      <polygon points="12,50 14,44 16,50 22,48 17,53 19,59 14,55 9,59 11,53 6,48" fill="#888" opacity="0.7" />
      {/* Scarf */}
      <path d="M32,54 Q50,62 68,54 Q68,60 50,66 Q32,60 32,54Z" fill={color} opacity="0.6" />
    </svg>
  ),

  lyra: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Magic circle on ground */}
      <ellipse cx="50" cy="108" rx="30" ry="6" fill={color} opacity="0.3" />
      <ellipse cx="50" cy="108" rx="22" ry="4" fill="none" stroke={color} strokeWidth="1" opacity="0.6" />
      {/* Robe */}
      <path d="M25,62 L20,110 L80,110 L75,62 Q60,72 50,70 Q40,72 25,62Z" fill={customization?.outfitColor || '#4A0080'} />
      {/* Star decorations on robe */}
      <text x="38" y="90" fontSize="8" fill={color} opacity="0.8">✦</text>
      <text x="54" y="85" fontSize="6" fill={color} opacity="0.6">✧</text>
      {/* Head */}
      <circle cx="50" cy="42" r="21" fill="#FFE4D6" />
      {/* Long hair */}
      <path d="M29,42 L22,80 Q26,85 30,80 L32,55Z" fill={customization?.hairColor || '#6B2FAA'} />
      <path d="M71,42 L78,80 Q74,85 70,80 L68,55Z" fill={customization?.hairColor || '#6B2FAA'} />
      <path d="M29,38 Q50,16 71,38 Q71,26 50,20 Q29,26 29,38Z" fill={customization?.hairColor || '#6B2FAA'} />
      {/* Eyes */}
      <ellipse cx="43" cy="43" rx="4" ry="4.5" fill="#6B2FAA" />
      <ellipse cx="57" cy="43" rx="4" ry="4.5" fill="#6B2FAA" />
      <circle cx="44" cy="42" r="1.5" fill="white" />
      <circle cx="58" cy="42" r="1.5" fill="white" />
      {/* Smile */}
      <path d="M44,53 Q50,58 56,53" stroke="#c0756b" strokeWidth="1.5" fill="none" />
      {/* Staff */}
      <rect x="76" y="20" width="3" height="80" rx="1.5" fill="#6B2FAA" />
      <circle cx="77" cy="18" r="7" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="77" cy="18" r="4" fill={color} opacity="0.8" />
      {/* Hat */}
      <path d="M30,36 Q50,6 70,36Z" fill={customization?.hairColor || '#6B2FAA'} />
      <rect x="25" y="35" width="50" height="5" rx="2" fill={customization?.hairColor || '#5a2088'} />
    </svg>
  ),

  redd: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Body */}
      <rect x="28" y="60" width="44" height="48" rx="4" fill={customization?.outfitColor || '#8B4513'} />
      {/* Coat */}
      <path d="M24,62 L18,110 L38,110 L38,65Z" fill={color} opacity="0.85" />
      <path d="M76,62 L82,110 L62,110 L62,65Z" fill={color} opacity="0.85" />
      {/* Vest stripes */}
      <rect x="44" y="62" width="12" height="46" fill="#F4C542" opacity="0.3" />
      {/* Head */}
      <circle cx="50" cy="43" r="22" fill="#DEB887" />
      {/* Hat */}
      <rect x="24" y="26" width="52" height="6" rx="3" fill="#2C1810" />
      <rect x="30" y="14" width="40" height="16" rx="4" fill={customization?.hat !== 'none' ? color : '#2C1810'} />
      <rect x="32" y="24" width="36" height="4" fill="#F4C542" opacity="0.7" />
      {/* Hair under hat */}
      <path d="M30,32 L26,42 Q28,44 30,42 L31,34Z" fill={customization?.hairColor || '#8B4513'} />
      <path d="M70,32 L74,42 Q72,44 70,42 L69,34Z" fill={customization?.hairColor || '#8B4513'} />
      {/* Eyes */}
      <circle cx="43" cy="45" r="3.5" fill="#2C1810" />
      <circle cx="57" cy="45" r="3.5" fill="#2C1810" />
      <circle cx="44" cy="44" r="1" fill="white" />
      <circle cx="58" cy="44" r="1" fill="white" />
      {/* Beard */}
      <path d="M38,54 Q50,65 62,54 Q60,62 50,66 Q40,62 38,54Z" fill={customization?.hairColor || '#6B3A2A'} />
      {/* Sword */}
      <rect x="12" y="60" width="3" height="45" rx="1" fill="#888" />
      <rect x="6" y="72" width="15" height="3" rx="1" fill="#F4C542" />
    </svg>
  ),

  hana: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Kimono/Hakama */}
      <path d="M22,62 L18,110 L82,110 L78,62 Q60,74 50,72 Q40,74 22,62Z" fill={customization?.outfitColor || '#641E16'} />
      {/* Obi belt */}
      <rect x="28" y="76" width="44" height="8" rx="2" fill="#F4C542" opacity="0.9" />
      <circle cx="50" cy="80" r="5" fill={color} />
      {/* Head */}
      <circle cx="50" cy="42" r="20" fill="#FFF0E8" />
      {/* Hair bun */}
      <circle cx="50" cy="22" r="10" fill={customization?.hairColor || '#1a0a00'} />
      <path d="M35,36 Q50,18 65,36 Q65,24 50,20 Q35,24 35,36Z" fill={customization?.hairColor || '#1a0a00'} />
      {/* Kanzashi (hair ornament) */}
      <line x1="42" y1="18" x2="38" y2="10" stroke={color} strokeWidth="1.5" />
      <circle cx="38" cy="9" r="3" fill={color} />
      <line x1="50" y1="14" x2="50" y2="6" stroke={color} strokeWidth="1.5" />
      <circle cx="50" cy="5" r="3" fill="#F4C542" />
      {/* Eyes */}
      <path d="M38,44 Q43,40 48,44" stroke="#1a0a00" strokeWidth="2" fill="none" />
      <path d="M52,44 Q57,40 62,44" stroke="#1a0a00" strokeWidth="2" fill="none" />
      <circle cx="43" cy="45" r="2.5" fill="#1a0a00" />
      <circle cx="57" cy="45" r="2.5" fill="#1a0a00" />
      {/* Gentle smile */}
      <path d="M44,54 Q50,57 56,54" stroke="#c0756b" strokeWidth="1.5" fill="none" />
      {/* Katana */}
      <rect x="70" y="18" width="3" height="70" rx="1" fill="#CCC" />
      <rect x="62" y="42" width="18" height="4" rx="2" fill="#F4C542" />
      <rect x="70" y="14" width="3" height="8" rx="1" fill="#8B4513" />
      {/* Cherry blossom */}
      <circle cx="20" cy="50" r="12" fill="none" stroke={color} strokeWidth="0.5" opacity="0.4" />
      <text x="14" y="56" fontSize="14" opacity="0.6">🌸</text>
    </svg>
  ),

  zira: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Forest spirits around */}
      <text x="5" y="45" fontSize="10" opacity="0.5">✦</text>
      <text x="82" y="60" fontSize="8" opacity="0.4">✧</text>
      {/* Body/tunic */}
      <path d="M28,62 L24,110 L76,110 L72,62 Q60,70 50,68 Q40,70 28,62Z" fill={customization?.outfitColor || '#1A5E35'} />
      {/* Leaf decorations */}
      <text x="30" y="80" fontSize="10" opacity="0.7">🍃</text>
      <text x="58" y="90" fontSize="8" opacity="0.6">🍃</text>
      {/* Head */}
      <circle cx="50" cy="42" r="21" fill="#DEB887" />
      {/* Pointed ear (elf) */}
      <path d="M28,40 L22,33 L27,38Z" fill="#DEB887" />
      <path d="M72,40 L78,33 L73,38Z" fill="#DEB887" />
      {/* Hair */}
      <path d="M29,38 Q50,18 71,38 Q70,24 50,18 Q30,24 29,38Z" fill={customization?.hairColor || '#1A5E35'} />
      {/* Hair ponytail */}
      <path d="M65,38 L78,65 Q80,70 76,65 L72,45Z" fill={customization?.hairColor || '#1A5E35'} />
      {/* Leaf headband */}
      <rect x="28" y="37" width="44" height="5" rx="2" fill={color} opacity="0.7" />
      {/* Eyes */}
      <ellipse cx="43" cy="44" rx="3.5" ry="4" fill={color} />
      <ellipse cx="57" cy="44" rx="3.5" ry="4" fill={color} />
      <circle cx="44" cy="43" r="1.5" fill="white" />
      <circle cx="58" cy="43" r="1.5" fill="white" />
      {/* Smile */}
      <path d="M44,53 Q50,57 56,53" stroke="#8B5E3C" strokeWidth="1.5" fill="none" />
      {/* Bow */}
      <path d="M78,20 Q82,35 78,50" stroke="#8B4513" strokeWidth="3" fill="none" />
      <line x1="78" y1="20" x2="78" y2="50" stroke="#ccc" strokeWidth="0.5" />
      <line x1="75" y1="34" x2="90" y2="30" stroke="#F4C542" strokeWidth="1.5" />
    </svg>
  ),

  nova: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Body */}
      <rect x="28" y="62" width="44" height="46" rx="5" fill={customization?.outfitColor || '#784212'} />
      {/* Explorer vest */}
      <rect x="38" y="62" width="24" height="46" fill={color} opacity="0.4" />
      {/* Pockets */}
      <rect x="30" y="72" width="8" height="8" rx="1" fill={color} opacity="0.6" />
      <rect x="62" y="72" width="8" height="8" rx="1" fill={color} opacity="0.6" />
      {/* Head */}
      <circle cx="50" cy="44" r="21" fill="#DEB887" />
      {/* Explorer hat */}
      <ellipse cx="50" cy="27" rx="28" ry="5" fill={customization?.hat !== 'none' ? color : '#5D4037'} />
      <rect x="28" y="20" width="44" height="10" rx="4" fill={customization?.hat !== 'none' ? color : '#6D4C41'} />
      {/* Hair */}
      <path d="M30,32 L26,44 Q28,46 30,44 L32,34Z" fill={customization?.hairColor || '#5D4037'} />
      <path d="M70,32 L74,44 Q72,46 70,44 L68,34Z" fill={customization?.hairColor || '#5D4037'} />
      {/* Eyes */}
      <circle cx="43" cy="46" r="3.5" fill="#4A2C0A" />
      <circle cx="57" cy="46" r="3.5" fill="#4A2C0A" />
      <circle cx="44" cy="45" r="1.2" fill="white" />
      <circle cx="58" cy="45" r="1.2" fill="white" />
      {/* Freckles */}
      <circle cx="40" cy="50" r="1" fill="#B8860B" opacity="0.6" />
      <circle cx="45" cy="51" r="0.8" fill="#B8860B" opacity="0.6" />
      <circle cx="55" cy="51" r="0.8" fill="#B8860B" opacity="0.6" />
      <circle cx="60" cy="50" r="1" fill="#B8860B" opacity="0.6" />
      {/* Smile */}
      <path d="M43,55 Q50,60 57,55" stroke="#8B5E3C" strokeWidth="1.5" fill="none" />
      {/* Map/compass */}
      <circle cx="20" cy="75" r="10" fill="#F2E3C6" stroke={color} strokeWidth="1.5" />
      <line x1="20" y1="65" x2="20" y2="85" stroke="#888" strokeWidth="1" />
      <line x1="10" y1="75" x2="30" y2="75" stroke="#888" strokeWidth="1" />
      <circle cx="20" cy="75" r="2" fill="#C63C3C" />
    </svg>
  ),

  brak: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Earth aura */}
      <ellipse cx="50" cy="110" rx="38" ry="7" fill={color} opacity="0.25" />
      {/* Body - large/muscular */}
      <rect x="20" y="58" width="60" height="50" rx="6" fill={customization?.outfitColor || '#1A5276'} />
      {/* Armor plates */}
      <rect x="20" y="58" width="20" height="22" rx="3" fill={color} opacity="0.5" />
      <rect x="60" y="58" width="20" height="22" rx="3" fill={color} opacity="0.5" />
      <rect x="34" y="58" width="32" height="8" rx="2" fill="#F4C542" opacity="0.6" />
      {/* Head - bigger */}
      <circle cx="50" cy="42" r="24" fill="#C68642" />
      {/* Hair */}
      <path d="M26,38 Q50,14 74,38 Q74,22 50,16 Q26,22 26,38Z" fill={customization?.hairColor || '#1a0a00'} />
      {/* Beard */}
      <path d="M34,54 Q50,70 66,54 Q64,64 50,68 Q36,64 34,54Z" fill={customization?.hairColor || '#2C1810'} />
      {/* Eyes */}
      <circle cx="42" cy="44" r="4" fill="#1a0a00" />
      <circle cx="58" cy="44" r="4" fill="#1a0a00" />
      <circle cx="43" cy="43" r="1.5" fill="white" />
      <circle cx="59" cy="43" r="1.5" fill="white" />
      {/* Eyebrows */}
      <path d="M38,38 Q42,36 46,38" stroke="#1a0a00" strokeWidth="2" fill="none" />
      <path d="M54,38 Q58,36 62,38" stroke="#1a0a00" strokeWidth="2" fill="none" />
      {/* Hammer weapon */}
      <rect x="74" y="55" width="5" height="50" rx="2" fill="#888" />
      <rect x="68" y="50" width="17" height="22" rx="3" fill={color} />
      <rect x="69" y="54" width="15" height="4" fill="#F4C542" opacity="0.6" />
    </svg>
  ),

  teo: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Body */}
      <rect x="28" y="62" width="44" height="46" rx="4" fill={customization?.outfitColor || '#784212'} />
      {/* Scholar coat */}
      <path d="M28,62 L22,110 L38,110 L38,65Z" fill="#2C1810" opacity="0.7" />
      <path d="M72,62 L78,110 L62,110 L62,65Z" fill="#2C1810" opacity="0.7" />
      {/* Book */}
      <rect x="10" y="70" width="16" height="22" rx="2" fill={color} />
      <rect x="11" y="71" width="14" height="20" rx="1" fill="#F2E3C6" />
      <line x1="18" y1="71" x2="18" y2="91" stroke={color} strokeWidth="2" />
      {/* Head */}
      <circle cx="50" cy="42" r="20" fill="#DEB887" />
      {/* Glasses */}
      <circle cx="43" cy="43" r="7" fill="none" stroke="#888" strokeWidth="1.5" />
      <circle cx="57" cy="43" r="7" fill="none" stroke="#888" strokeWidth="1.5" />
      <line x1="50" y1="43" x2="50" y2="43" stroke="#888" strokeWidth="1.5" />
      <line x1="36" y1="43" x2="32" y2="41" stroke="#888" strokeWidth="1.5" />
      <line x1="64" y1="43" x2="68" y2="41" stroke="#888" strokeWidth="1.5" />
      {/* Eyes behind glasses */}
      <circle cx="43" cy="43" r="3" fill="#4A2C0A" />
      <circle cx="57" cy="43" r="3" fill="#4A2C0A" />
      <circle cx="44" cy="42" r="1" fill="white" />
      <circle cx="58" cy="42" r="1" fill="white" />
      {/* Hair */}
      <path d="M30,36 Q50,16 70,36 Q70,24 50,18 Q30,24 30,36Z" fill={customization?.hairColor || '#5D4037'} />
      {/* Side hair */}
      <path d="M30,36 L26,50 Q28,52 30,50 L32,38Z" fill={customization?.hairColor || '#5D4037'} />
      {/* Smile */}
      <path d="M44,53 Q50,57 56,53" stroke="#8B5E3C" strokeWidth="1.5" fill="none" />
      {/* Telescope */}
      <rect x="68" y="50" width="20" height="6" rx="3" fill="#888" />
      <rect x="80" y="48" width="8" height="10" rx="2" fill={color} />
      <circle cx="68" cy="53" r="4" fill="#6DD5FA" opacity="0.7" />
    </svg>
  ),

  vesper: ({ color, customization }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Shadow clone */}
      <ellipse cx="38" cy="108" rx="14" ry="5" fill={color} opacity="0.2" />
      {/* Body */}
      <rect x="28" y="62" width="44" height="46" rx="4" fill={customization?.outfitColor || '#0E6655'} />
      {/* Thief jacket */}
      <path d="M36,62 L30,75 L40,75 L40,110 L34,110 L28,62Z" fill={color} opacity="0.5" />
      {/* Belt with tools */}
      <rect x="28" y="82" width="44" height="5" rx="2" fill="#888" />
      <circle cx="40" cy="84" r="3" fill="#F4C542" />
      <circle cx="60" cy="84" r="3" fill="#F4C542" />
      {/* Head */}
      <circle cx="50" cy="42" r="20" fill="#6DBEAA" />
      {/* Bandit mask */}
      <rect x="30" y="40" width="40" height="10" rx="3" fill="#0E6655" />
      {/* Sly eyes */}
      <path d="M34,43 Q40,38 46,43" stroke="white" strokeWidth="1" fill="none" />
      <path d="M54,43 Q60,38 66,43" stroke="white" strokeWidth="1" fill="none" />
      <circle cx="40" cy="44" r="3" fill="white" />
      <circle cx="60" cy="44" r="3" fill="white" />
      <circle cx="40" cy="44" r="1.5" fill="#0E6655" />
      <circle cx="60" cy="44" r="1.5" fill="#0E6655" />
      {/* Hair */}
      <path d="M30,38 Q50,18 70,38 Q70,24 50,18 Q30,24 30,38Z" fill={customization?.hairColor || '#1a0a00'} />
      {/* Smirk */}
      <path d="M44,56 Q52,60 60,55" stroke="#2C7A6A" strokeWidth="1.5" fill="none" />
      {/* Daggers */}
      <line x1="80" y1="55" x2="80" y2="75" stroke="#CCC" strokeWidth="3" />
      <polygon points="80,50 77,56 83,56" fill="#CCC" />
      <rect x="77" y="68" width="6" height="4" rx="1" fill={color} />
    </svg>
  ),
};

export default function Character({
  characterId = 'kael',
  customization = {},
  size = 'md',
  animationType = 'idle',
  className = '',
}) {
  const sizeClasses = {
    xs: 'w-12 h-14',
    sm: 'w-20 h-24',
    md: 'w-32 h-38',
    lg: 'w-48 h-56',
    xl: 'w-64 h-72',
  };

  const AvatarComponent = avatars[characterId] || avatars.kael;
  const animations = characterAnimations[characterId] || characterAnimations.kael;
  const charColor = customization.auraColor || '#F4C542';

  const getAnimation = () => {
    if (animationType === 'idle') return animations.idle;
    if (animationType === 'success') return { animate: animations.success };
    if (animationType === 'error') return { animate: animations.error };
    if (animationType === 'special') return { animate: animations.special };
    return animations.idle;
  };

  const anim = getAnimation();

  return (
    <motion.div
      animate={anim}
      className={`${sizeClasses[size] || sizeClasses.md} relative ${className}`}
    >
      {/* Aura effect */}
      {customization.aura !== 'none' && (
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full blur-lg"
          style={{ background: customization.auraColor || charColor, opacity: 0.3 }}
        />
      )}
      <AvatarComponent
        color={charColor}
        customization={customization}
      />
    </motion.div>
  );
}
