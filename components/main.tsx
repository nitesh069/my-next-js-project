import Image from "next/image";

export default function Page() {
  return (
    <section className="bg-[#fbf7f2] py-20 px-6">
      <h1 className="text-center text-5xl font-semibold text-[#2f3e1f] mb-16">
        My Specialties
      </h1>

      <div className="max-w-6xl mx-auto grid gap-5 md:grid-cols-3">
        {/* Card 1 */}
        <div className="border-2 border-black bg-[#e8e4dc] p-8 text-start">
          <h3 className="text-xl font-semibold text-[#2f3e1f] mb-4">
            Self-Esteem
          </h3>
          <p className="text-[#2f3e1f]/80 mb-10">
            Building a strong sense of self-worth is key to living
             a fulfilled
            life. Let's work together to bolster your self-esteem.
          </p>
          <div className="mx-auto w-56 h-56 rounded-full overflow-hidden">
            <img 
                src="/image3.png"
                alt="Burnout"
                className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Card 2 */}
        <div className="border-2 border-black bg-[#e8e4dc] p-8 text-start">
          <h3 className="text-xl font-semibold text-[#2f3e1f] mb-4">
            Relationships
          </h3>
          <p className="text-[#2f3e1f]/80 mb-10">
            Navigating relationships can be complex. I'm here to guide you
            through these complexities to help you form healthier connections.
          </p>
          <div className="mx-auto w-56 h-56 rounded-full overflow-hidden">
           <img 
                src="/image4.png"
                alt="Burnout"
                className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Card 3 */}
        <div className="border-2 border-black bg-[#e8e4dc] p-8 text-start ">
          <h3 className="text-xl font-semibold text-[#2f3e1f] mb-4">
            Burnout
          </h3>
          <p className="text-[#2f3e1f]/80 mb-10">
            Feeling overwhelmed by your career is more common than you think.
            Together, we'll identify strategies to manage and prevent burnout.
          </p>
          <div className="mx-auto w-56 h-56 rounded-full overflow-hidden">
           <img 
                src="/image5.png"
                alt="Burnout"
                className="w-full h-full object-cover"
            />

          </div>
        </div>
      </div>
    </section>
  );
}
