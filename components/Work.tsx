import Image from "next/image";

export default function Page() {
  return (
    <section className="bg-[#d7d4de] min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">

        {/* IMAGE */}
      <div
  className="
    relative w-full
    min-h-[360px]
    sm:min-h-[420px]
    md:min-h-screen
  "
>
  <Image
    src="/image.png"
    alt="Calm Woman"
    fill
    priority
    sizes="(max-width: 768px) 100vw, 50vw"
    className="object-cover"
  />
</div>


        {/* CONTENT */}
        <div
          className="
            flex flex-col justify-between
            px-6 sm:px-10 lg:px-20
            py-12 sm:py-16 lg:py-20
            text-[#2f3e1f]
          "
        >
          {/* TEXT */}
          <div className="max-w-xl">
            <h1
              className="
                text-3xl sm:text-4xl lg:text-5xl
                font-semibold leading-tight
                mb-8
              "
            >
              You don’t have to do <br />
              this all <em className="italic">alone.</em>
            </h1>

            <p className="mb-6 text-base sm:text-lg">
              If you are facing any of these, there’s hope:
            </p>

            <ul className="space-y-4 list-disc list-inside text-sm sm:text-base mb-8">
              <li>Persistent feelings of sadness or hopelessness</li>
              <li>Trouble focusing or making decisions</li>
              <li>Difficulty maintaining relationships</li>
              <li>Feeling constantly exhausted or unmotivated</li>
              <li>A pervasive sense of being overwhelmed</li>
            </ul>

            <p className="text-sm sm:text-base text-[#3a4a2a]">
              With empathy and guidance, we'll work together to navigate the
              challenges life throws your way.
            </p>
          </div>

          {/* CTA — SMOOTH SCROLL */}
          <div className="mt-12">
            <a href="#contact">
              <button
                className="
                  w-full sm:w-auto
                  px-10 py-3
                  border-2 border-[#2f3e1f]
                  text-lg font-medium
                  transition-all duration-300
                  hover:bg-[#2d4f35]
                  hover:text-white
                "
              >
                Work With Me →
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
