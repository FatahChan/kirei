export function KireiLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative">
        {/* Kirei text with leaf positioned above the 'r' */}
        <div className="text-2xl font-serif font-bold text-foreground tracking-wide">
          Ki
          <span className="relative">
            r{/* Pink leaf positioned above the 'r' */}
            <svg
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C12 2 8 6 8 12C8 16 10 18 12 18C14 18 16 16 16 12C16 6 12 2 12 2Z"
                fill="#E879A6"
                stroke="#E879A6"
                strokeWidth="1"
              />
              <path d="M12 6C12 6 14 8 16 10" stroke="#D1477A" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </span>
          ei
        </div>
      </div>
      {/* COSMETICS text */}
      <div className="text-xs font-medium text-muted-foreground tracking-[0.2em] mt-1">COSMETICS</div>
    </div>
  )
}
