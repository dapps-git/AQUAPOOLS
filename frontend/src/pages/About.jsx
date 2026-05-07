const About = () => {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-8">About AquaPools</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded with a mission to provide clean and safe drinking water to every household, AquaPools has grown to become Kerala's most trusted name in water treatment.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              With over a decade of experience and 6 branches across the state, we specialize in high-quality RO, UV, and industrial water purification systems.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="p-6 bg-secondary/20 rounded-2xl">
                <h3 className="text-3xl font-bold text-primary">10k+</h3>
                <p className="text-sm text-primary/60 font-bold uppercase">Happy Customers</p>
              </div>
              <div className="p-6 bg-secondary/20 rounded-2xl">
                <h3 className="text-3xl font-bold text-primary">6</h3>
                <p className="text-sm text-primary/60 font-bold uppercase">Branches</p>
              </div>
            </div>
          </div>
          <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[500px]">
             <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" alt="team" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;
