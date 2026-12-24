/** Shown at once after a click, while the page is on its way. */
export default function Loading() {
  return (
    <div role="status" className="ru-waiting">
      <span className="sr-only">Loading</span>
      <div className="h-9 w-56 bg-[#dfe9f5]" />
      <div className="mt-3 h-5 w-80 max-w-full bg-[#e7eef8]" />
      <div className="mt-9 border border-ru-line bg-white">
        {Array.from({ length: 7 }, (_, index) => (
          <div key={index} className="flex items-center gap-4 border-b border-ru-line px-5 py-3.5 last:border-b-0">
            <div className="size-12 bg-[#e7eef8]" />
            <div className="flex-1">
              <div className="h-4 bg-[#dfe9f5]" style={{ width: `${26 + ((index * 13) % 22)}%` }} />
              <div className="mt-2 h-3.5 bg-[#eef3fa]" style={{ width: `${38 + ((index * 17) % 30)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
