"use client";

import Image from "next/image";
import { useState } from "react";

export default function Page() {
  const [open, setOpen] = useState(2);

  const faqs = [
    { q: "Do you take insurance?", a: "Answer goes here." },
    { q: "What are your rates?", a: "Answer goes here." },
    {
      q: "Do you have any openings?",
      a: "Answer goes here.",
    },
  ];

  return (
    <section className="bg-[#f6f1ea] py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 px-6 md:px-12 items-center">

        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <div className="relative w-[340px] h-[520px] md:w-[380px] md:h-[560px] rounded-t-full overflow-hidden">
            <Image
              src="/image8.png"
              alt="Flowers"
              fill
              className="object-cover scale-110"
              priority
            />
          </div>
        </div>

        {/* RIGHT FAQ CONTENT */}
        <div className="text-[#2f3e1f]">
          <h2 className="text-4xl font-semibold mb-10">FAQs</h2>

          <div className="border-t border-[#2f3e1f]/40">
            {faqs.map((item, i) => (
              <div key={i} className="border-b border-[#2f3e1f]/40 py-6">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex justify-between items-center text-left text-2xl font-medium"
                >
                  {item.q}
                  <span className="text-3xl">
                    {open === i ? "−" : "+"}
                  </span>
                </button>

                {open === i && (
                  <p className="mt-4 max-w-md text-base">
                    {item.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
