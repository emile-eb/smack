type SectionHeaderProps = {
  label?: string;
  title: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export default function SectionHeader({
  label,
  title,
  align = "center",
  tone = "dark"
}: SectionHeaderProps) {
  const alignClasses = align === "center" ? "text-center items-center" : "text-left items-start";
  const toneClasses = tone === "light" ? "text-brand-white" : "text-brand-black";

  return (
    <div className={`mb-12 flex flex-col gap-4 ${alignClasses} ${toneClasses}`}>
      {label ? (
        <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-red">
          {label}
        </span>
      ) : null}
      <h2 className="text-3xl font-black uppercase tracking-tight md:text-4xl lg:text-5xl">
        {title}
      </h2>
    </div>
  );
}
