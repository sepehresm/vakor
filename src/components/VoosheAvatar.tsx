// آیکون اختصاصی «ووشه»: دختر دانشجوی حقوق با عینک، صورت گرد و پس‌زمینه سفید
export function VoosheAvatar({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-slate-200 ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* پس‌زمینه سفید پایه */}
        <circle cx="32" cy="32" r="32" fill="#FFFFFF" />

        {/* موی ساده و مرتب پشت سر */}
        <path
          d="M16 32C16 20 22.5 13 32 13C41.5 13 48 20 48 32V42C48 44 45 45 44 42V31C44 24 39 20 32 20C25 20 20 24 20 31V42C19 45 16 44 16 42V32Z"
          fill="#2D2A32"
        />

        {/* یقه ساده دانشجویی */}
        <path
          d="M21 53C22.5 47.5 26.8 45 32 45C37.2 45 41.5 47.5 43 53"
          fill="#164236"
        />

        {/* صورت گرد */}
        <circle cx="32" cy="32" r="12.5" fill="#FDE2C8" />

        {/* چتری و فرق موی ساده */}
        <path
          d="M20 28C21.5 21.5 26 18.5 32 18.5C38 18.5 42.5 21.5 44 28C41 25 36.5 24 32 25C27.5 24 23 25 20 28Z"
          fill="#2D2A32"
        />

        {/* عینک گرد */}
        <circle
          cx="26.8"
          cy="32"
          r="3.8"
          stroke="#1E293B"
          strokeWidth="1.6"
          fill="#FFFFFF"
          fillOpacity="0.35"
        />
        <circle
          cx="37.2"
          cy="32"
          r="3.8"
          stroke="#1E293B"
          strokeWidth="1.6"
          fill="#FFFFFF"
          fillOpacity="0.35"
        />
        <path d="M30.6 32H33.4" stroke="#1E293B" strokeWidth="1.6" />

        {/* چشم‌ها */}
        <circle cx="26.8" cy="32.2" r="1.1" fill="#1E293B" />
        <circle cx="37.2" cy="32.2" r="1.1" fill="#1E293B" />

        {/* گونه ملایم و لبخند ساده */}
        <circle cx="23.5" cy="36" r="1.4" fill="#F4A5AE" fillOpacity="0.55" />
        <circle cx="40.5" cy="36" r="1.4" fill="#F4A5AE" fillOpacity="0.55" />
        <path
          d="M29 37.8C30 39.2 34 39.2 35 37.8"
          stroke="#B45364"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
