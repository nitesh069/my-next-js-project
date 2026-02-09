"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
/* ======================
   ANIMATION VARIANTS
====================== */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8 },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8 },
  },
};

/* ======================
   MAIN PAGE
====================== */
export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="min-h-screen bg-[#cdc5ce] px-5 pt-32 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 text-4xl font-serif text-[#2f4f1e] sm:text-6xl"
          >
            Let’s Connect
          </motion.h1>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* LEFT */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="mb-4 max-w-md text-lg text-[#2f4f1e]/80">
                Starting therapy is courageous.
              </p>

              <p className="mb-8 max-w-md text-lg text-[#2f4f1e]/80">
                Get in touch for questions, or to book a free 15-minute
                consultation.
              </p>

              <div className="relative mt-12 w-[260px] sm:w-[300px]">
                <div className="overflow-hidden rounded-t-full shadow-xl">
                  <Image
                    src="/image.png"
                    alt="Therapy space"
                    width={300}
                    height={360}
                  />
                </div>

                <div className="absolute -bottom-10 -right-12 rounded-full border-[6px] border-[#ece8df] bg-white shadow-2xl">
                  <Image
                    src="/image9.png"
                    alt="Detail"
                    width={150}
                    height={150}
                    className="rounded-full"
                  />
                </div>
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex items-start lg:justify-center"
            >
              <div className="max-w-md rounded-2xl bg-[#243b14] p-10 text-white shadow-2xl">
                <p className="text-lg text-white/90">
                  <span className="mb-3 block font-semibold uppercase">
                    Please Note
                  </span>
                  This contact form is not HIPAA-compliant. You can embed a
                  HIPAA-compliant form or link to your client portal instead.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOCIAL */}
      <SocialSection />

      {/* OFFICE */}
      <OfficeSection />
    </>
  );
}

/* ======================
   SOCIAL SECTION
====================== */
function SocialSection() {
  return (
    <section className="bg-[#f6f1ea] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-16 text-4xl font-serif text-[#2f4f1e] sm:text-5xl">
          Find me on social.
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {["/image.png", "/image2.png", "/image5.png", "/image7.png"].map(
            (src, i) => (
              <div key={i} className="overflow-hidden bg-white">
                <Image
                  src={src}
                  alt="Social"
                  width={300}
                  height={400}
                  className="object-cover"
                />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* ======================
   OFFICE SECTION
====================== */
function OfficeSection() {
  return (
    <>
      {/* MAP */}
      <section className="bg-gradient-to-br from-[#7b7a43] to-[#6a6a3a] px-5 py-28">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <h2 className="mb-10 text-4xl font-serif">My Office</h2>
            <p>
              123 Example Street <br />
              Minneapolis, MN
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
            <iframe
              title="Office location"
              src="https://www.google.com/maps?q=Minneapolis,MN&output=embed"
              className="h-[360px] w-full border-0 grayscale"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section className="bg-[#fbf6ef] text-[#1f3d1a]">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-16">
          <div>
            <h2 className="text-4xl mb-6">Lilac Template</h2>
            <p>
              123 Example Road <br />
              Minneapolis, MN
            </p>
          </div>

          <div>
            <h3 className="text-2xl mb-6">Hours</h3>
            <p>
              Monday – Friday <br />
              10am – 6pm
            </p>
          </div>

          <div>
            <h3 className="text-2xl mb-6">Find</h3>
            <a href="/" className="underline block">
              Home
            </a>
            <a href="/contact" className="underline block">
              Contact
            </a>
            <a href="/blog" className="underline block">
              Blog
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
