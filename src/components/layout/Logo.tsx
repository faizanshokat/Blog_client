import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
      <svg 
        width="40" 
        height="40" 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <circle cx="20" cy="20" r="18" fill="url(#gradient1)" opacity="0.2"/>
        <path 
          d="M15 12C15 10.3431 16.3431 9 18 9H22C23.6569 9 25 10.3431 25 12V28C25 29.6569 23.6569 31 22 31H18C16.3431 31 15 29.6569 15 28V12Z" 
          fill="url(#gradient1)"
        />
        <path d="M11 16H15V24H11V16Z" fill="url(#gradient2)"/>
        <path d="M25 16H29V24H25V16Z" fill="url(#gradient2)"/>
        
        <defs>
          <linearGradient 
            id="gradient1" 
            x1="20" 
            y1="2" 
            x2="20" 
            y2="38" 
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#3B82F6"/>
            <stop offset="1" stopColor="#8B5CF6"/>
          </linearGradient>
          <linearGradient 
            id="gradient2" 
            x1="20" 
            y1="2" 
            x2="20" 
            y2="38" 
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8B5CF6"/>
            <stop offset="1" stopColor="#3B82F6"/>
          </linearGradient>
        </defs>
      </svg>
      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        BlogVerse
      </span>
    </Link>
  );
}
