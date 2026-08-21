import Image from "next/image";
import { profile } from "../data/profile";

export default function ProfileImage() {
  return (
    <div className="relative flex justify-center">

      {/* Blue Glow */}

      <div
        className="
          absolute
          h-72
          w-72
          rounded-full
          bg-[var(--primary)]
          blur-3xl
          opacity-20
          transition-colors
          duration-300
        "
      />

      <div
        className="
          relative
          h-72
          w-72
          overflow-hidden
          rounded-full
          border-4
          border-[var(--primary)]
          shadow-2xl
          transition-all
          duration-500
          hover:scale-105
          md:h-80
          md:w-80
          lg:h-96
          lg:w-96
        "
      >
        <Image
          src={profile.photo}
          alt={profile.name}
          fill
          priority
          sizes="(max-width: 768px) 280px, (max-width: 1024px) 320px, 384px"
          className="object-cover"
        />
      </div>

    </div>
  );
}