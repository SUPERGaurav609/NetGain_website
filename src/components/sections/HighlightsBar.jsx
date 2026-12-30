const HIGHLIGHTS = [
  {
    id: 'learning',
    title: 'Online Learning',
    subtitle: 'Learn from anywhere',
    iconColor: 'text-white',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 5.5C9.6 4 6.5 3.6 3.5 4.3A1 1 0 0 0 2.7 5.3v13a1 1 0 0 0 1.2.97c2.7-.6 5.5-.2 7.6 1.13V5.5Zm1 14.9c2.1-1.33 4.9-1.73 7.6-1.13a1 1 0 0 0 1.2-.97v-13a1 1 0 0 0-.8-.98C18 3.6 14.9 4 12.5 5.5v14.9Z" />
      </svg>
    ),
  },
  {
    id: 'skills',
    title: 'Practical Skills',
    subtitle: 'Build in-demand skills',
    iconColor: 'text-white',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.1 7.1 0 0 0-1.63-.94l-.36-2.54a.49.49 0 0 0-.49-.42h-3.84a.49.49 0 0 0-.49.42l-.36 2.54c-.58.23-1.13.55-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.7 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.05.3-.08.62-.08.94s.03.64.08.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32c.13.22.39.31.6.22l2.39-.96c.5.39 1.05.71 1.63.94l.36 2.54c.04.24.25.42.49.42h3.84c.24 0 .45-.18.49-.42l.36-2.54c.58-.23 1.13-.55 1.63-.94l2.39.96c.22.09.47 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2Z" />
      </svg>
    ),
  },
  {
    id: 'community',
    title: 'Affiliate Community',
    subtitle: 'Grow with a strong team',
    iconColor: 'text-[#fbbf24]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 12a3.5 3.5 0 1 0-3.5-3.5A3.5 3.5 0 0 0 12 12Zm-6.5 1a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 5.5 13Zm13 0a2.5 2.5 0 1 0-2.5-2.5 2.5 2.5 0 0 0 2.5 2.5ZM12 13.5c-2.67 0-5.5 1.34-5.5 3.5v1.5h11V17c0-2.16-2.83-3.5-5.5-3.5Zm-6.5 1c-1.83 0-4 .92-4 2.5V18.5h4V17c0-.88.39-1.67 1.03-2.32-.33-.11-.68-.18-1.03-.18Zm13 0c-.35 0-.7.07-1.03.18.64.65 1.03 1.44 1.03 2.32v1.5h4V17c0-1.58-2.17-2.5-4-2.5Z" />
      </svg>
    ),
  },
  {
    id: 'growth',
    title: 'Personal Growth',
    subtitle: 'Achieve your goals',
    iconColor: 'text-[#fbbf24]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2ZM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8Zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1Z" />
      </svg>
    ),
  },
]

export default function HighlightsBar() {
  return (
    <section className="relative z-20 -mt-6 w-full px-4 pb-5 sm:px-6">
      <div className="mx-auto max-w-[1260px] rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-[#f6f9ff] px-4 py-4 shadow-[0_14px_34px_rgba(15,35,75,0.1)] sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200/90">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-start gap-3.5 sm:justify-center lg:px-5"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1c62e8] via-[#0d3ca3] to-[#061c54] shadow-[0_6px_16px_rgba(13,60,163,0.32)] ring-2 ring-sky-200/70 ${item.iconColor}`}
              >
                {item.icon}
              </div>
              <div className="min-w-0">
                <h2 className="text-[15.5px] font-bold leading-snug text-[#0b1f4d]">
                  {item.title}
                </h2>
                <p className="text-[13px] font-normal text-slate-600">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
