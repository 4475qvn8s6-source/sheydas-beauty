export default function SectionDivider() {
  return (
    <div className="relative flex items-center justify-center overflow-hidden bg-transparent" style={{ height: '2px' }}>
      <div className="absolute inset-0 flex items-center">
        <div
          className="w-full"
          style={{
            height: '1px',
            background: 'linear-gradient(to right, transparent 0%, rgba(201,169,110,0.12) 8%, rgba(201,169,110,0.45) 30%, rgba(201,169,110,0.6) 50%, rgba(201,169,110,0.45) 70%, rgba(201,169,110,0.12) 92%, transparent 100%)',
          }}
        />
      </div>
      <div className="relative z-10 flex items-center gap-3 bg-transparent px-4">
        <div className="w-1 h-1 rounded-full bg-[#C9A96E] opacity-50" />
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path d="M7 0L8.4 5.6L14 7L8.4 8.4L7 14L5.6 8.4L0 7L5.6 5.6L7 0Z" fill="#C9A96E" opacity="0.65" />
        </svg>
        <div className="w-1 h-1 rounded-full bg-[#C9A96E] opacity-50" />
      </div>
    </div>
  )
}
