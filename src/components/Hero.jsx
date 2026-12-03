import bannerImg from '../../assets/banner-stack.png';

export default function Hero() {
  return (
    <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Build Your Ideal
            <br />
            <span className="brand-gradient-text">Development Stack</span>
          </h1>
          <p className="mt-6 text-gray-600 text-base sm:text-lg max-w-xl">
            Explore frontend, backend, database, and tooling options, compare them side by side, and put
            together the stack that fits your next project.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#technologies"
              className="brand-gradient text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:opacity-90 transition"
            >
              Explore Technologies
            </a>
            <a
              href="#about"
              className="bg-white text-gray-800 font-semibold px-6 py-3 rounded-xl border border-gray-200 hover:border-gray-300 transition"
            >
              Learn More
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src={bannerImg}
            alt="Dev Stack illustration"
            className="w-full max-w-md lg:max-w-lg drop-shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}