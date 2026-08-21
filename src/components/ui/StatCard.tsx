type StatCardProps = {
  number: string;
  label: string;
};

export default function StatCard({
  number,
  label,
}: StatCardProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-[var(--card-border)]
        bg-[var(--card)]

        px-4
        py-4

        text-center

        shadow-sm

        transition-all
        duration-300

        hover:-translate-y-1
        hover:border-[var(--primary)]
        hover:shadow-lg
      "
    >

      <h3
        className="
          text-2xl
          font-bold
          text-[var(--primary)]
          transition-colors
          duration-300
        "
      >
        {number}
      </h3>

      <p
        className="
          mt-1
          text-sm
          text-[var(--text-secondary)]
          transition-colors
          duration-300
        "
      >
        {label}
      </p>

    </div>
  );
}