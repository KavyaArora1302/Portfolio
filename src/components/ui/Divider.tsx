export default function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="h-px w-16 border-t border-dotted border-gold-line sm:w-28" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <span className="h-px w-16 border-t border-dotted border-gold-line sm:w-28" />
    </div>
  );
}
