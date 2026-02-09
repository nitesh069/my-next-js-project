export default function Home() {
  return (
    <main className="bg-[#fbf7f2] min-h-screen">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-[60px] grid grid-cols-1 md:grid-cols-2 gap-[120px] items-center">

        {/* LEFT IMAGE */}
        <div className="flex justify-center md:justify-start">
          <div className="w-[520px] aspect-[3/5] mt-10 rounded-t-full overflow-hidden">
            <img
              src="/image.png"
              alt="Lilac flowers"
              className="w-full h-full object-cover object-bottom"
            />
          </div>
        </div>

        {/* RIGHT TEXT */}
        <div className="text-center md:text-left">
          <h1 className="text-[42px] md:text-[64px] font-semibold text-[#2f3e1f] leading-[1.15] mb-6">
            Live your life <br className="hidden md:block" />
            in full bloom
          </h1>

          <p className="text-[18px] text-[#2f3e1f] mb-10  font-semibold">
            Therapy for Adults in Minneapolis, MN.
          </p>

          <button
            className="
              border border-[#2f3e1f]
              px-8 py-3
              text-[13px]
              font-semibold
              tracking-[0.18em]
              text-[#2f3e1f]
              transition-all
              duration-900
              hover:bg-[#2f3e1f]
              hover:text-[#fbf7f2]
              ml-15
             
            "
          >
            CONNECT WITH ME →
          </button>
        </div>

      </section>
    </main>
  );
}
