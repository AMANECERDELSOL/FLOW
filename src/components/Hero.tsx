export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-cream-light via-white to-emerald-50 py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-orchid-deep rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-vibrant rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="font-playfair text-5xl md:text-7xl text-graphite leading-tight">
            Descubre tu
            <span className="text-emerald-vibrant block mt-2">Belleza Natural</span>
          </h1>
          <p className="font-montserrat text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
            Productos de cuidado personal que fusionan la elegancia de la naturaleza con la innovación del presente.
          </p>
          <div className="pt-8">
            <a
              href="#productos"
              className="inline-block px-8 py-4 bg-orchid-deep text-white font-montserrat font-semibold text-lg rounded-full hover:bg-orchid-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              Explorar Productos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
