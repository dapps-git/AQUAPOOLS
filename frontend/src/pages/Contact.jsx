import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">Get in Touch</h1>
            <p className="text-gray-500 mb-12">Have questions about our products or need a service quote? We're here to help!</p>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Call Us</h4>
                  <p className="text-gray-500">+91 9747900014</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center shrink-0">
                  <Mail className="text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Email Us</h4>
                  <p className="text-gray-500">info@aquapools.com</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Visit Us</h4>
                  <p className="text-gray-500">Guruvayoor Road, Koottanad, Palakkad</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 bg-secondary/20 p-8 md:p-16 rounded-[3rem]">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Your Name" className="w-full px-6 py-4 rounded-2xl border-none bg-white outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                <input type="email" placeholder="Your Email" className="w-full px-6 py-4 rounded-2xl border-none bg-white outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
              <input type="text" placeholder="Subject" className="w-full px-6 py-4 rounded-2xl border-none bg-white outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              <textarea placeholder="Your Message" className="w-full px-6 py-4 rounded-2xl border-none bg-white outline-none focus:ring-2 focus:ring-primary/20 transition-all min-h-[200px]"></textarea>
              <button className="bg-primary text-white px-10 py-5 rounded-full font-bold flex items-center gap-2 hover:shadow-xl active:scale-95 transition-all">
                Send Message <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Contact;
