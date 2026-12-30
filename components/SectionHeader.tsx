export default function SectionHeader({ 
  label, 
  title, 
  className = "" 
}: { 
  label: string; 
  title: string; 
  className?: string 
}) {
  return (
    <div className={className}>
      <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">{label}</div>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mt-3">{title}</h2>
    </div>
  )
}
