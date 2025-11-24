export default function HomePage() {
  return (
    <div>

      {/* HERO SECTION */}
      <section 
        className="hero-bg py-20 px-10"
        style={{
          backgroundImage: "url('/image.png')",
        }}
        >
        <h1 className="bg-yellow-300 text-4xl font-extrabold px-6 py-2 inline-block">
          First Aid at Work
        </h1>

        <div className="mt-8 flex max-w-5xl shadow-xl">

          {/* Text */}
          <div className="bg-white p-10 flex-1 text-lg leading-relaxed text-gray-700">
            This course provides a comprehensive set of practical skills
            needed by first aiders in most workplaces, giving both the ability
            and knowledge to deal with first aid emergencies. It meets the
            standards required to help comply with Health and Safety (First aid)
            regulations.
          </div>

          {/* CTA */}
          <div className="bg-gray-800 text-white p-10 flex items-end justify-end w-80 text-right font-medium">
            Book your course now →
          </div>

        </div>
      </section>

      {/* BOTTOM NAV */}
      <div className="bg-gray-900 text-gray-300 text-sm py-4 px-10 flex gap-10">
        <span className="font-semibold">Explore the course:</span>
        <span className="hover:text-white cursor-pointer">Course description</span>
        <span className="hover:text-white cursor-pointer">Assessment and certification</span>
        <span className="hover:text-white cursor-pointer">Any questions?</span>
        <span className="hover:text-white cursor-pointer">Recommended products</span>
      </div>

    </div>
  );
}
