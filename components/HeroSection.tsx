import Image from "next/image";

export default function Page() {
  return (
    <section className="bg-[#f0eeea] min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 px-6 md:px-12">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center text-[#2f3e1f]">
          <h1 className="text-5xl md:text-6xl font-semibold mb-6">
            Hi, I'm Lilac.
          </h1>

          <p className="max-w-lg text-lg leading-relaxed mb-10">
            I m committed to providing a safe and supportive environment where
            we can explore your thoughts, feelings, and behaviors. With empathy
            and guidance,
            We ll work together to navigate the challenges life
            throws your way.
          </p>

          <button className="w-fit border  ml-50 mt-10 border-[#2f3e1f] px-9 py-3 font-semibold   transition-colors 
    duration-900 uppercase text-sm tracking-wide hover:bg-[#2f3e1f] hover:text-[#efeae2] ">
            Let’s Chat →
          </button>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="relative flex justify-center items-center">

          {/* Oval / Arch Image */}
          <div className="relative w-[340px] h-[520px] md:w-[380px] md:h-[560px] overflow-hidden rounded-t-full">
            <Image
              src="/image.png"
              alt="Lilac flowers"
              fill
              className="object-cover scale-110"
              priority
            />
          </div>

          {/* Small Circular Overlay */}
          <div className="absolute -bottom-6 -right-2 w-48 h-48 rounded-full overflow-hidden border-4 border-[#efeae2]">
            <Image
              src="/image7.png"
              alt="Flower detail"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
