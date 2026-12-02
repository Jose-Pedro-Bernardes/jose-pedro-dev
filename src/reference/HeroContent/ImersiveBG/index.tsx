"use client";

import { useState } from "react";
import Image from "next/image";

export function ImersiveBG() {
  const [straightened, setStraightened] = useState(false);

  return (
    <aside
      className="
        relative
        shrink-0

        w-[300px]
        max-w-[340px]

        sm:max-w-[420px]

        aspect-square

        hero:w-[380px]
        hero:max-w-none
        hero:mt-5
      "
    >
      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          rounded-full
          overflow-hidden
        "
      >
        <Image
          src="/assets/eula.jpg"
          width={700}
          height={700}
          alt="José Pedro Bernardes"
          loading="eager"
          priority
          onMouseEnter={() => setStraightened(true)}
          onTouchStart={() => setStraightened(true)}
          className={`
            border-accent/20
            border-solid
            border-[4px]
            w-[80%]
            h-[80%]
            object-cover
            select-none
            transition-transform
            duration-700
            ease-out
            motion-reduce:transition-none
            ${straightened ? "rotate-0" : "rotate-[3deg]"}
          `}
        />
      </div>

      <span className="absolute bottom-[14%] right-[30%] flex h-6 w-6 z-20">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex h-6 w-6 rounded-full bg-green-500 border-2 border-black" />
      </span>
    </aside>
  );
}
