import Image from "next/image";

export function ImersiveBG() {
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
        style={{
          maskImage: "radial-gradient(circle, black 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle, black 50%, transparent 100%)",
        }}
      >
        <Image
          src="/assets/eula.jpg"
          width={700}
          height={700}
          alt="José Pedro Bernardes"
          loading="eager"
          priority
          className="
            border-[#c2410c]/20
            border-solid
            border-[4px]
            w-[80%]
            h-[80%]
            object-cover
            pointer-events-none
            select-none
            rotate-[3deg]
          "
        />
      </div>

      <span className="absolute bottom-[14%] right-[30%] flex h-6 w-6 z-20">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex h-6 w-6 rounded-full bg-green-500 border-2 border-black" />
      </span>
    </aside>
  );
}
