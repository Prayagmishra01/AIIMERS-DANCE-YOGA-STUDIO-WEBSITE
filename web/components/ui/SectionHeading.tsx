export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  id,
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  id?: string;
  /** light = maroon text on beige sections; dark = light text on maroon hero bands */
  tone?: "light" | "dark";
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const eyebrowCls =
    tone === "dark" ? "text-gold-300" : "text-gold-600";
  const titleCls =
    tone === "dark" ? "text-white" : "text-maroon-900";
  const subtitleCls =
    tone === "dark" ? "text-white/80" : "text-maroon-900/75";

  return (
    <div className={`mb-10 max-w-3xl md:mb-14 ${alignClass}`}>
      {eyebrow ? (
        <p
          className={`mb-2 text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowCls}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={`font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.4rem] md:leading-tight ${titleCls}`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${subtitleCls}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
