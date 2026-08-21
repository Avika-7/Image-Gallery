import { useEffect, useState } from "react";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

export default function ImageSlider({ url, limit = 5, page = 1 }) {
  const [images, setImages] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(page);

  async function fetchImages(getUrl) {
    try {
      setLoading(true);
      setErrorMsg(null);

      const response = await fetch(
        `${getUrl}?page=${currentPage}&limit=${limit}`,
      );

      if (!response.ok) throw new Error("Failed to fetch images");

      const data = await response.json();
      setImages(data);
      setCurrentSlide(0);
    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (url) fetchImages(url);
  }, [url, currentPage, limit]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#08090d] flex items-center justify-center p-6">
        <div className="w-full max-w-4xl h-110 rounded-3xl bg-zinc-900 animate-pulse" />
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="min-h-screen bg-[#08090d] flex items-center justify-center p-6">
        <div className="w-full max-w-4xl rounded-3xl bg-zinc-900 border border-zinc-800 p-10 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center text-2xl">
            !
          </div>
          <h2 className="text-white font-semibold text-lg mt-4">
            Unable to load gallery
          </h2>
          <p className="text-zinc-500 text-sm mt-2">
            Something went wrong while fetching the images.
          </p>
          <button
            onClick={() => fetchImages(url)}
            className="mt-5 px-5 py-2 rounded-xl bg-white text-black text-sm font-medium hover:bg-zinc-200 transition"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!images.length) {
    return (
      <div className="min-h-screen bg-[#08090d] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900/60 p-10 text-center">
          <div className="text-4xl text-zinc-600">◌</div>
          <h2 className="text-white font-semibold mt-4">No images available</h2>
          <p className="text-zinc-500 text-sm mt-2">
            The gallery is currently empty.
          </p>
        </div>
      </div>
    );
  }

  const currentImage = images[currentSlide];

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-3 sm:px-6">
      <section className="relative w-full max-w-4xl">
        {/* Header */}
        <header className="flex items-center justify-between mb-2 px-1">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Gallery
            </p>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-100">
              Image Collection
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevPage}
              disabled={currentPage === 1}
              className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-white hover:text-black disabled:opacity-30 disabled:hover:bg-white/5 disabled:hover:text-zinc-400 transition"
            >
              <BsArrowLeft />
            </button>

            <span className="flex items-center justify-center gap-1 text-sm text-zinc-400">
              Page
              <input
                type="number"
                min="1"
                onChange={(e) => setCurrentPage(Number(e.target.value))}
                value={currentPage}
                className="w-8 appearance-none bg-transparent text-center text-white font-medium outline-none border-b border-white/20 focus:border-white"
              />
            </span>

            <button
              onClick={nextPage}
              className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-white hover:text-black transition"
            >
              <BsArrowRight />
            </button>
          </div>
        </header>

        {/* Main Image */}
        <div className="relative group justify-center items-center flex">
          <div className="relative h-110 overflow-hidden rounded-[22px] border border-white/8 bg-zinc-950">
            <img
              key={currentImage.id}
              src={currentImage.download_url}
              alt={`Gallery image ${currentSlide + 1}`}
              className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
            />

            {/* Gradient */}
            <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-black/75 via-transparent to-black/20" />

            {/* Previous */}
            <button
              onClick={prevSlide}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white hover:text-black transition-all duration-300"
            >
              <BsArrowLeft />
            </button>

            {/* Next */}
            <button
              onClick={nextSlide}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white hover:text-black transition-all duration-300"
            >
              <BsArrowRight />
            </button>

            {/* Bottom Content */}
            <div className="absolute bottom-0 left-0 right-0 px-5 py-4 sm:px-6">
              <div className="flex items-end justify-between">
                <h2 className="text-lg sm:text-xl font-semibold mt-1">
                  Image {currentSlide + 1}
                </h2>

                <span className="text-xs text-white/50">
                  {currentSlide + 1} of {images.length}
                </span>
              </div>

              <div className="mt-3 h-0.5 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-500"
                  style={{
                    width: `${((currentSlide + 1) / images.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail Rail */}
        <div className="mt-3 grid grid-cols-5 sm:grid-cols-10 gap-2">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setCurrentSlide(index)}
              className={`relative w-full aspect-4/3 rounded-lg overflow-hidden transition-all duration-300 ${currentSlide === index ? "ring-2 ring-white ring-offset-1 ring-offset-[#08090d] scale-[1.03]" : "opacity-45 hover:opacity-100"}`}
            >
              <img
                src={image.download_url}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1 left-1 text-[9px] px-1.5 py-0.5 rounded bg-black/50 backdrop-blur-md text-white/80">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-1.5 mt-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1 rounded-full transition-all duration-300 ${currentSlide === index ? "w-5 bg-white" : "w-1 bg-zinc-600"}`}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
