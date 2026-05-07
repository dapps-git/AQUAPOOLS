import { Settings, PenTool as Tool, ShieldCheck, Zap, RefreshCw, Droplets } from 'lucide-react';

const Services = () => {
  const services = [
    { icon: <Droplets className="w-8 h-8" />, title: "Water Quality Testing", desc: "Professional chemical and biological analysis of your water source." },
    { icon: <Settings className="w-8 h-8" />, title: "Custom Plant Setup", desc: "Design and installation of RO/UV plants for residential and commercial use." },
    { icon: <Tool className="w-8 h-8" />, title: "Annual Maintenance", desc: "Reliable AMC plans to keep your purifiers running at peak efficiency." },
    { icon: <RefreshCw className="w-8 h-8" />, title: "Filter Replacement", desc: "Genuine spare parts and filter membranes replacement service." },
    { icon: <ShieldCheck className="w-8 h-8" />, title: "Water Softening", desc: "Advanced solutions for hard water treatment and scaling issues." },
    { icon: <Zap className="w-8 h-8" />, title: "Technical Support", desc: "On-site troubleshooting and repair within 24-48 hours." },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-transparent">
      <div className="bg-secondary/30 py-20 mb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">Our Services</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Complete end-to-end water treatment solutions tailored to your specific needs.</p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="p-10 bg-white rounded-3xl border border-primary/5 hover:shadow-2xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-secondary flex items-center justify-center text-primary rounded-2xl mb-6">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">{s.title}</h3>
              <p className="text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Services;
