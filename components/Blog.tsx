"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Type for Accordion items
interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

// CTA Section Component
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

      <button
        type="button"
        className="border border-white px-8 py-4 uppercase tracking-wider hover:bg-white hover:text-[#7a7a45] transition-colors duration-300"
      >
        Get in touch →
      </button>
    </section>
  );
}

export default function BlogPage() {
  const [open, setOpen] = useState<string | null>("certifications");

  const blogs = [
    {
      id: 1,
      title: "Blog Post Three",
      date: "3/11/19",
      image: "/image3.png",
    },
    {
      id: 2,
      title: "Blog Post Four",
      date: "3/11/19",
      image: "/image3.png",
    },
  ];

  const accordionItems: AccordionItem[] = [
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
    <main className="min-h-screen bg-[#FBF7F2] pt-24">
      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative w-full h-[520px] overflow-hidden rounded-t-full">
          <Image
            src="/image10.jpg"
            alt="Reading cozy blog image"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="text-[#243B1C]">
          <h1 className="text-4xl md:text-5xl font-semibold mb-6">
            The Lilac Blog
          </h1>

          <p className="text-lg leading-relaxed max-w-md">
            My tiny corner of the internet where I talk about all things
            healing, heart, and wholeness.
          </p>

          <p className="mt-6 font-medium">Glad you’re here.</p>
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="bg-[#d6d0c5]">
        <div className="max-w-7xl mx-auto px-10 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            {blogs.map((blog) => (
              <div key={blog.id} className="flex flex-col gap-4">
                <div className="relative w-full aspect-square overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <span className="text-sm">{blog.date}</span>

                <h2 className="text-4xl font-semibold text-[#2F4A2C]">
                  {blog.title}
                </h2>

                <Link
                  href={`/blog/${blog.id}`}
                  className="text-sm underline underline-offset-4 w-fit hover:opacity-70 transition"
                >
                  Read More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="bg-[#e9e5dd] py-32">
        <div className="max-w-3xl mx-auto px-6 text-[#2f3e1f]">
          <h2 className="text-center text-4xl font-semibold mb-12">
            My Professional Background
          </h2>

          <div className="border-t border-[#2f3e1f]/40">
            {accordionItems.map((item) => (
              <div key={item.id} className="border-b border-[#2f3e1f]/40">
                <button
                  onClick={() => setOpen(open === item.id ? null : item.id)}
                  className="w-full flex justify-between items-center py-6 text-left text-xl font-medium"
                  aria-expanded={open === item.id}
                  aria-controls={`panel-${item.id}`}
                >
                  {item.title}
                  <span className="text-2xl">{open === item.id ? "−" : "+"}</span>
                </button>

                <div
                  id={`panel-${item.id}`}
                  className={`overflow-hidden transition-all duration-500 ${
                    open === item.id ? "max-h-96 py-4" : "max-h-0 py-0"
                  }`}
                >
                  {item.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />

      {/* Footer */}
      <footer className="bg-[#fbf7f1] text-[#2f3b2f]">
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Left */}
          <div className="space-y-6">
            <h3 className="text-3xl font-medium">Lilac Template</h3>
            <p className="leading-relaxed font-semibold">
              123 Example Road <br />
              Minneapolis, MN
            </p>
            <p>
              <a href="mailto:email@example.com" className="underline font-semibold">
                email@example.com
              </a>
              <br />
              <a href="tel:+919999999999" className="underline font-semibold">
                (+91) 99999-99999
              </a>
            </p>
          </div>

          {/* Center */}
          <div className="space-y-4 font-semibold">
            <h4 className="text-xl font-medium">Hours</h4>
            <p>Mon-Sat</p>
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

        <div className="bg-[#e9e4db] py-10 text-center text-sm space-y-4 px-6">
          <div className="flex flex-wrap justify-center gap-5 underline text-base text-black font-medium cursor-pointer">
            <a href="#">Privacy & Cookies Policy</a>
            <a href="#">Good Faith Estimate</a>
            <a href="#">Website Terms & Conditions</a>
            <a href="#">Disclaimer</a>
          </div>

          <p className="opacity-100 font-medium text-[#2f3b2f] text-base">
            Website Template Credits:{" "}
            <span className="underline text-black font-semibold text-base cursor-pointer">
              Go Bloom Creative
            </span>
          </p>

          <p className="opacity-100 font-medium text-[#2f3b2f] mt-10 text-base">
            All Rights Reserved © 2026 Your Business Name Here, LLC.
          </p>
        </div>
      </footer>
    </main>
  );
}
