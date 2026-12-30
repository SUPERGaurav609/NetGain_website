export default function TopBar() {
  return (
    <div className="w-full bg-gradient-to-r from-[#041036] via-[#09236b] to-[#041036] px-4 py-2 text-center text-white">
      <div className="mx-auto flex max-w-[1320px] items-center justify-center gap-2 text-[12px] font-medium tracking-wide sm:text-[13px]">
        <svg
          className="h-4 w-4 shrink-0 text-[#fbbf24]"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.36 3.64a1 1 0 0 1 1.41.15A10.95 10.95 0 0 1 22 10.5c0 2.5-.8 4.82-2.16 6.72a1 1 0 1 1-1.62-1.17A8.96 8.96 0 0 0 20 10.5c0-2.04-.67-3.93-1.8-5.45a1 1 0 0 1 .16-1.41ZM3 10a2 2 0 0 1 2-2h3.59l5.7-4.3A1 1 0 0 1 16 4.5v15a1 1 0 0 1-1.7.7L8.58 16H7v4a1 1 0 0 1-2 0v-4H5a2 2 0 0 1-2-2v-4Z" />
        </svg>
        <span>
          Empowering Minds, Enriching Futures — Join NetGain Affiliate Today!
        </span>
      </div>
    </div>
  )
}
