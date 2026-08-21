type SectionTitleProps = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div className="mb-12">
      <h2
        className="
          text-4xl
          font-bold
          tracking-tight
          text-[var(--foreground)]
          transition-colors
          duration-300
        "
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className="
            mt-4
            max-w-2xl
            text-lg
            leading-8
            text-[var(--text-secondary)]
            transition-colors
            duration-300
          "
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}