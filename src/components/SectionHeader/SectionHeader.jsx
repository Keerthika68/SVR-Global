export default function SectionHeader({
  badgeText,
  heading,
  align = "center",
}) {
  const alignment = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`${alignment} mb-16 max-w-7xl`}>
      <span className="inline-block bg-greeny text-black text-md font-semibold px-8 py-2 rounded-xl mb-4">
        {badgeText}
      </span>
      <h2 className="text-4xl md:text-4xl text-bold">{heading}</h2>
    </div>
  );
}
