import { MapPin, Phone, Clock, Mail, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Branches = () => {
  const branchData = [
    {
      id: "palakkad",
      name: "AQUA POOL & SR FLAMES (Main)",
      desc: "Water Treatment Solution & Stove Gallery",
      address: "Guruvayoor Road, Near Koottanad Juma Masjid, Koottanad, Palakkad DT, 679533",
      phone: "9747900014",
      gst: "32CMEPS4240Q2ZN"
    },
    {
      id: "cherpulassery",
      name: "AQUA POOL - Cherpulassery",
      desc: "Water Treatment Solution",
      address: "Pattambi Road, Sahakarana Bank Building, Manjakkal, Cherpulassery, 679503",
      phone: "9207240947",
      gst: "32CMEPS4240Q3ZM"
    },
    {
      id: "ottapalam",
      name: "AQUA POOL - Ottapalam",
      desc: "Water Treatment Solution",
      address: "Near Civil Station Road, Kanniyampuram, Ottapalam, 679104",
      phone: "8089803387",
      gst: "32CMEPS4240Q3ZM"
    },
    {
      id: "perinthalmanna",
      name: "AQUA POOL - Perinthalmanna",
      desc: "Water Treatment Solution",
      address: "Pattambi Road, Cholonkunnu, Perinthalmanna, 679322",
      phone: "9847862171",
      gst: "32CMEPS4240Q2ZN"
    },
    {
      id: "valancherry",
      name: "AQUA POOL - Valancherry",
      desc: "Water Treatment Solution",
      address: "Valanchery-Perinthalmanna Road, Opp Advanz Medical Centre, Bavapadi, Valanchery",
      phone: "9747900041",
    },
    {
      id: "pattambi",
      name: "AQUA POOL - Pattambi",
      desc: "Water Treatment Solution",
      address: "Kalpaka Street Melepattambi, Pattambi, Palakkad, 679306",
      phone: "8606517947",
    },
    {
      id: "kozhikode",
      name: "AQUA POOL - Kozhikode",
      desc: "Upcoming Service Center",
      address: "Focus Mall Road, Kozhikode, Kerala",
      phone: "9747900014",
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-transparent">
      <div className="bg-primary py-8 mb-6">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-white text-4xl md:text-6xl mb-4 font-extrabold">Our Branches</h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Find the nearest AquaPools center for expert consultation and service. 
            We are strategically located to serve you better across Kerala.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {branchData.map((branch, i) => (
            <motion.div
              id={branch.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              key={branch.id}
              className="bg-white p-8 md:p-12 shadow-sm border border-primary/5 hover:shadow-xl transition-all group"
            >
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-primary/40 text-xs font-bold uppercase tracking-widest mb-4">
                    <MapPin size={14} /> Branch Office
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-secondary transition-colors">{branch.name}</h2>
                  <p className="text-primary/60 font-medium mb-6">{branch.desc}</p>
                  
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center shrink-0">
                        <MapPin className="text-primary" size={18} />
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{branch.address}</p>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center shrink-0">
                        <Phone className="text-primary" size={18} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Call Support</p>
                        <p className="text-primary font-bold">{branch.phone}</p>
                      </div>
                    </div>

                    {branch.gst && (
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                          <Clock className="text-primary/40" size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">GST Registration</p>
                          <p className="text-primary/60 font-mono text-xs">{branch.gst}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="w-full md:w-64 h-64 rounded-3xl bg-secondary/20 overflow-hidden relative">
                  {/* Placeholder for Map - In real app, use Google Maps iframe */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                    <MapPin size={32} className="text-primary/20 mb-2" />
                    <p className="text-xs text-primary/40 font-bold mb-4">Interactive Map View Coming Soon</p>
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[10px] bg-primary text-white px-4 py-2 rounded-full font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-secondary hover:text-primary transition-all"
                    >
                      Open in Maps <ExternalLink size={12} />
                    </a>
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=400" 
                    className="w-full h-full object-cover opacity-10 mix-blend-multiply"
                    alt="map background"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Branches;
