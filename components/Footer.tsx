
"use client";

import { useState } from "react";
import Link from "next/link";

type AccordionItem = {
  id: string;
  title: string;
  content: string;
};

function CTASection() {
  return (
    <section className="bg-[#7a7a45] text-white py-24 px-6 text-center">
      <h2 className="text-4xl md:text-5xl font-semibold mb-6">
        Get started today.
      </h2>

      <p className="max-w-2xl mx-auto text-lg md:text-xl opacity-90 mb-10">
        Ready to take the first step towards a happier, healthier you?
        Contact me to book your first session. I look forward to starting
        this therapeutic journey with you.
      </p>

      <button className="border border-white px-8 py-4 uppercase tracking-wider hover:bg-white hover:text-[#7a7a45] transition">
        Get in touch →
      </button>
    </section>
  );
}

export default function Page() {
  const [open, setOpen] = useState<string | null>("certifications");

  const items: AccordionItem[] = [
    {
      id: "education",
      title: "Education",
      content: "Education details go here.",
    },
    {
      id: "licensure",
      title: "Licensure",
      content: "Licensure details go here.",
    },
    {
      id: "certifications",
      title: "Certifications",
      content:
        "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.",
    },
  ];

  return (
    <>
      <section className="bg-[#e9e5dd] py-32">
        <div className="max-w-3xl mx-auto px-6 text-[#2f3e1f]">
          {/* Heading */}
          <h2 className="text-center text-4xl font-semibold mb-12">
            My Professional Background
          </h2>

          {/* Accordion */}
          <div className="border-t border-[#2f3e1f]/40">
            {items.map((item) => (
              <div
                key={item.id}
                className="border-b border-[#2f3e1f]/40"
              >
                <button
                  onClick={() =>
                    setOpen(open === item.id ? null : item.id)
                  }
                  className="w-full flex justify-between items-center py-6 text-left text-xl font-medium"
                >
                  {item.title}
                  <span className="text-2xl">
                    {open === item.id ? "−" : "+"}
                  </span>
                </button>

                {open === item.id && (
                  <div className="pb-8 pl-6 max-w-xl leading-relaxed">
                    {item.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
         
      </section>
      <CTASection />
        
       
 
    <footer className="bg-[#fbf7f1] text-[#2f3b2f]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-16">
        
        {/* Left */}
        <div className="space-y-6 ">
          <h3 className="text-3xl font-medium">Lilac Template</h3>
          <p className="leading-relaxed font-semibold">
            123 Example Road <br />
            Minneapolis, MN
          </p>
          <p>
            <a href="mailto:email@example.com" className="underline font-semibold">
             
            </a>
            <br />
            <a href="tel-99999999" className="underline font-semibold">
              (+91) 99999-99999
            </a>
          </p>
        </div>

        {/* Center */}
        <div className="space-y-4 font-semibold ">
          <h4 className="text-xl font-medium ">Hours</h4>
           <p className="">
                Mon-Sat
           </p>
        </div>

        {/* Right */}
        <div className="space-y-4 md:text-right">
          <h4 className="text-xl font-medium">Find</h4>
          <ul className="space-y-2">
           
           <li>
  <Link href="/" className="underline font-semibold">
    Home
  </Link>
</li>

<li>
  <Link href="/contact" className="underline font-semibold">
    Contact
  </Link>
</li>

<li>
  <Link href="/blog" className="underline font-semibold">
    Blog
  </Link>
</li>


              </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#e9e4db] py-10 text-center text-sm space-y-4 px-6">
        <div className="flex flex-wrap justify-center gap-5 underline text-base text-black font-medium cursor-pointer">
          <a href="#">Privacy & Cookies Policy</a>
          <a href="#">Good Faith Estimate</a>
          <a href="#">Website Terms & Conditions</a>
          <a href="#">Disclaimer</a>
        </div>

        <p className="opacity-100 font-medium text-[#2f3b2f]  text-base">
          Website Template Credits:{" "}
          <span className="underline text-black font-semibold text-base cursor-pointer ">Go Bloom Creative</span>
        </p>

        <p className="opacity-100 font-medium text-[#2f3b2f] mt-10 text-base">
          All Rights Reserved © 2026 Your Business Name Here, LLC.
        </p>
      </div>
    </footer>
  

    </>
  );
}
