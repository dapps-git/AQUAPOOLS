import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail, ExternalLink, ArrowLeft, Navigation } from 'lucide-react';

const branchData = [
  {
    id: "palakkad",
    name: "AQUA POOL & SR FLAMES (Main)",
    desc: "Water Treatment Solution & Stove Gallery",
    address: "Guruvayoor Road, Near Koottanad Juma Masjid, Koottanad, Palakkad DT, 679533",
    phone: "9747900014",
    gst: "32CMEPS4240Q2ZN",
    mapQuery: "Guruvayoor+Road+Koottanad+Palakkad+Kerala+679533",
    lat: 10.7867,
    lng: 76.0553,
  },
  {
    id: "cherpulassery",
    name: "AQUA POOL - Cherpulassery",
    desc: "Water Treatment Solution",
    address: "Pattambi Road, Sahakarana Bank Building, Manjakkal, Cherpulassery, 679503",
    phone: "9207240947",
    gst: "32CMEPS4240Q3ZM",
    mapQuery: "Cherpulassery+Palakkad+Kerala+679503",
    lat: 10.8802,
    lng: 76.3128,
  },
  {
    id: "ottapalam",
    name: "AQUA POOL - Ottapalam",
    desc: "Water Treatment Solution",
    address: "Near Civil Station Road, Kanniyampuram, Ottapalam, 679104",
    phone: "8089803387",
    gst: "32CMEPS4240Q3ZM",
    mapQuery: "Ottapalam+Palakkad+Kerala+679104",
    lat: 10.7711,
    lng: 76.3730,
  },
  {
    id: "perinthalmanna",
    name: "AQUA POOL - Perinthalmanna",
    desc: "Water Treatment Solution",
    address: "Pattambi Road, Cholonkunnu, Perinthalmanna, 679322",
    phone: "9847862171",
    gst: "32CMEPS4240Q2ZN",
    mapQuery: "Perinthalmanna+Malappuram+Kerala+679322",
    lat: 10.9714,
    lng: 76.2253,
  },
  {
    id: "valancherry",
    name: "AQUA POOL - Valancherry",
    desc: "Water Treatment Solution",
    address: "Valanchery-Perinthalmanna Road, Opp Advanz Medical Centre, Bavapadi, Valanchery",
    phone: "9747900041",
    mapQuery: "Valanchery+Malappuram+Kerala",
    lat: 10.8858,
    lng: 76.0643,
  },
  {
    id: "pattambi",
    name: "AQUA POOL - Pattambi",
    desc: "Water Treatment Solution",
    address: "Kalpaka Street Melepattambi, Pattambi, Palakkad, 679306",
    phone: "8606517947",
    mapQuery: "Pattambi+Palakkad+Kerala+679306",
    lat: 10.8047,
    lng: 76.1808,
  },
  {
    id: "kozhikode",
    name: "AQUA POOL - Kozhikode",
    desc: "Upcoming Service Center",
    address: "Focus Mall Road, Kozhikode, Kerala",
    phone: "9747900014",
    mapQuery: "Focus+Mall+Kozhikode+Kerala",
    lat: 11.2588,
    lng: 75.7804,
  }
];

const BranchDetail = () => {
  const { branchId } = useParams();

  // If no specific branch, show all branches
  const selectedBranch = branchData.find(b => b.id === branchId);
  const displayBranches = selectedBranch ? [selectedBranch] : branchData;

  return (
    <div className="min-h-screen pt-20 pb-20 bg-transparent">
      {/* Header */}
      <div className="hero-gradient py-6 mb-4 relative overflow-hidden">
        <div className="bubble-container" style={{ opacity: 0.15 }}>
          {[0, 1, 2, 3, 4, 5].map(i => <div key={i} className="bubble" />)}
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-white/50 text-xs hover:text-white transition-colors mb-4">
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <h1 className="text-white text-3xl md:text-5xl mb-2 font-black">
            {selectedBranch ? selectedBranch.name : 'Our Branches'}
          </h1>
          <p className="text-white/50 max-w-xl mx-auto text-xs md:text-sm">
            {selectedBranch
              ? selectedBranch.desc
              : 'Find the nearest AquaPools center for expert consultation and service across Kerala.'
            }
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Branch List Navigation (when showing all) */}
        {!selectedBranch && (
          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {branchData.map(branch => (
              <Link
                key={branch.id}
                to={`/branches/${branch.id}`}
                className="px-5 py-2 rounded-full text-sm font-bold bg-white text-primary border border-primary/10 hover:bg-primary hover:text-white transition-all duration-200 shadow-sm"
              >
                {branch.name.replace('AQUA POOL - ', '').replace('AQUA POOL & SR FLAMES (Main)', 'Palakkad (Main)')}
              </Link>
            ))}
          </div>
        )}

        {/* Branch Cards */}
        <div className="space-y-10">
          {displayBranches.map((branch, i) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white overflow-hidden shadow-lg border border-primary/5"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Branch Info */}
                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-4">
                    <MapPin size={14} />
                    Branch Office
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">{branch.name}</h2>
                  <p className="text-primary/50 font-medium mb-8">{branch.desc}</p>

                  <div className="space-y-5">
                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-xl bg-secondary/40 flex items-center justify-center shrink-0">
                        <MapPin className="text-primary" size={18} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Address</p>
                        <p className="text-slate-600 text-sm leading-relaxed">{branch.address}</p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 rounded-xl bg-secondary/40 flex items-center justify-center shrink-0">
                        <Phone className="text-primary" size={18} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Phone</p>
                        <a href={`tel:+91${branch.phone}`} className="text-primary font-bold hover:text-accent transition-colors">+91 {branch.phone}</a>
                      </div>
                    </div>

                    {branch.gst && (
                      <div className="flex gap-4 items-center">
                        <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
                          <Clock className="text-primary/40" size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">GST Registration</p>
                          <p className="text-primary/50 font-mono text-xs">{branch.gst}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3 mt-8">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${branch.mapQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full text-sm font-bold hover:shadow-lg transition-all active:scale-95"
                    >
                      <Navigation size={14} />
                      Get Directions
                    </a>
                    <a
                      href={`tel:+91${branch.phone}`}
                      className="flex items-center gap-2 bg-secondary/30 text-primary px-6 py-3 rounded-full text-sm font-bold hover:bg-secondary/60 transition-all"
                    >
                      <Phone size={14} />
                      Call Now
                    </a>
                  </div>
                </div>

                {/* Google Map Embed */}
                <div className="lg:w-1/2 h-80 lg:h-auto min-h-[350px] relative bg-slate-100">
                  <iframe
                    title={`Map - ${branch.name}`}
                    width="100%"
                    height="100%"
                    style={{ border: 0, position: 'absolute', inset: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps?q=${branch.mapQuery}&output=embed`}
                    allowFullScreen
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Back to all branches (when viewing single) */}
        {selectedBranch && (
          <div className="mt-12">
            <h3 className="text-xl font-bold mb-6">Other Branches</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {branchData.filter(b => b.id !== branchId).map(branch => (
                <Link
                  key={branch.id}
                  to={`/branches/${branch.id}`}
                  className="group flex items-center gap-4 p-5 bg-white rounded-2xl border border-primary/5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary/40 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin size={16} className="text-primary group-hover:text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-primary truncate">
                      {branch.name.replace('AQUA POOL - ', '').replace('AQUA POOL & SR FLAMES (Main)', 'Palakkad (Main)')}
                    </p>
                    <p className="text-xs text-slate-400">{branch.phone}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}


      </div>
    </div>
  );
};

export default BranchDetail;
