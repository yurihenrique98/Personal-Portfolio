type TechBadgeProps = {
  name: string;
};

export default function TechBadge({ name }: TechBadgeProps) {
  const isRestApis = name === "REST APIs";

  return (
    <span
      className={`
        inline-flex
        min-h-[42px]
        min-w-[90px]
        items-center
        justify-center
        whitespace-nowrap

        rounded-full

        border-2
        border-[var(--primary)]

        bg-[var(--card)]

        px-6
        py-2.5

        text-center
        text-base
        font-semibold
        leading-none

        text-[var(--foreground)]

        shadow-sm

        transition-all
        duration-300

        hover:-translate-y-1
        hover:bg-[var(--primary)]
        hover:text-white
        hover:shadow-lg
        hover:shadow-blue-500/20

        ${isRestApis ? "min-w-[125px]" : ""}
      `}
    >
      {name}
    </span>
  );
}