import React, { useEffect, useState } from 'react';

const AboutPage = () => {
  // State for animated counters
  const [counts, setCounts] = useState({
    customers: 0,
    products: 0,
    countries: 0,
    years: 0
  });

  // Animation for stat counters on scroll
  useEffect(() => {
    const animateCount = (key, targetValue) => {
      let start = 0;
      const duration = 2000;
      const increment = targetValue / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= targetValue) {
          setCounts(prev => ({ ...prev, [key]: targetValue }));
          clearInterval(timer);
        } else {
          setCounts(prev => ({ ...prev, [key]: Math.floor(start) }));
        }
      }, 16);
    };

    // Start animations when component mounts
    animateCount('customers', 15000);
    animateCount('products', 120);
    animateCount('countries', 30);
    animateCount('years', 12);
  }, []);

  // Sample testimonials data (replace with your API data later)
  const testimonials = [
    {
      id: 1,
      name: "Eleanor Pena",
      role: "Verified Buyer",
      content: "The authentic Oud fragrance is absolutely mesmerizing. Long-lasting and pure. Worth every penny!",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      id: 2,
      name: "Jerome Bell",
      role: "Regular Customer",
      content: "Best Oud oil I've found in the UK. The packaging is premium and delivery is always fast.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 3,
      name: "Emily Lee",
      role: "Fragrance Enthusiast",
      content: "From East London to my doorstep — incredible quality and even better customer service.",
      rating: 4,
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    }
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section with Background Overlay */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-r from-amber-900/90 to-black/80">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1600&q=80" 
            alt="Luxury Oud Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="inline-block mb-4 px-4 py-1 bg-amber-600/80 backdrop-blur-sm rounded-full text-sm tracking-wide">
            Est. 2012
          </div>
          <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
            The Essence of
            <span className="block text-amber-400">Greatness</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            From humble market stall to global fragrance house — our journey is crafted with passion, 
            authenticity, and the finest Oud.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Mission Card */}
            <div className="bg-amber-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="text-amber-700" size={28} />
              </div>
              <h2 className="text-3xl font-serif mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To operate with deep consideration and reverence for our team, partners, the natural world, 
                and the global community. We source only the highest quality ingredients to create products 
                from the gifts of Mother Earth with the intention to heal, and spread joy.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow text-white">
              <div className="w-16 h-16 bg-amber-700 rounded-full flex items-center justify-center mb-6">
                <Leaf className="text-amber-100" size={28} />
              </div>
              <h2 className="text-3xl font-serif mb-4">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed">
                Through the abundant gifts of Mother Earth we create and offer body care products that excite 
                the senses, optimize health, and radiate natural beauty — leaving everything more beautiful, 
                happier, and infinitely healthier.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline / Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">The Greatness Journey</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">
              From £600 to multi-million pound success — a decade of dedication
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line (hidden on mobile) */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-amber-200"></div>
            
            {/* Timeline Item 1 */}
            <div className="relative flex flex-col md:flex-row items-center mb-16">
              <div className="md:w-1/2 md:pr-12 md:text-right">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-2xl font-bold text-amber-700 mb-2">2012</h3>
                  <h4 className="text-xl font-semibold mb-2">The Humble Beginning</h4>
                  <p className="text-gray-600">Started with just £600 capital at East London market stalls, selling authentic Oud oils directly to customers.</p>
                </div>
              </div>
              <div className="md:w-1/2"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full border-4 border-white hidden md:block"></div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative flex flex-col md:flex-row items-center mb-16">
              <div className="md:w-1/2"></div>
              <div className="md:w-1/2 md:pl-12">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-2xl font-bold text-amber-700 mb-2">2018</h3>
                  <h4 className="text-xl font-semibold mb-2">The Great Transition</h4>
                  <p className="text-gray-600">Major brand facelift, expanded team, and launched new product lines attracting UK-wide customer base.</p>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full border-4 border-white hidden md:block"></div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 md:pr-12 md:text-right">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-2xl font-bold text-amber-700 mb-2">2024+</h3>
                  <h4 className="text-xl font-semibold mb-2">Global Recognition</h4>
                  <p className="text-gray-600">Multi-million pound success with international delivery to 30+ countries. Still committed to authentic, quality Oud.</p>
                </div>
              </div>
              <div className="md:w-1/2"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full border-4 border-white hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-16 bg-gradient-to-r from-amber-800 to-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">{counts.years}+</div>
              <div className="text-amber-300 uppercase text-sm tracking-wider">Years of Excellence</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">{Math.floor(counts.customers / 1000)}K+</div>
              <div className="text-amber-300 uppercase text-sm tracking-wider">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">{counts.products}+</div>
              <div className="text-amber-300 uppercase text-sm tracking-wider">Premium Products</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">{counts.countries}+</div>
              <div className="text-amber-300 uppercase text-sm tracking-wider">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Quote className="mx-auto text-amber-500 mb-4" size={36} />
            <h2 className="text-4xl font-serif mb-4">What Our Customers Say</h2>
            <p className="text-gray-600">Trusted by thousands for authentic Oud experiences</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={`${i < testimonial.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges & Shipping Info */}
      <section className="py-12 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Truck className="text-amber-700 mb-2" size={28} />
              <p className="font-semibold">Free UK Delivery</p>
              <p className="text-sm text-gray-600">On orders £15+</p>
            </div>
            <div className="flex flex-col items-center">
              <RotateCcw className="text-amber-700 mb-2" size={28} />
              <p className="font-semibold">Easy Returns</p>
              <p className="text-sm text-gray-600">Within 14 days</p>
            </div>
            <div className="flex flex-col items-center">
              <Globe className="text-amber-700 mb-2" size={28} />
              <p className="font-semibold">International Delivery</p>
              <p className="text-sm text-gray-600">From £15</p>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="text-amber-700 mb-2" size={28} />
              <p className="font-semibold">Authenticity Guaranteed</p>
              <p className="text-sm text-gray-600">100% Pure Oud</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Newsletter Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <Mail className="mx-auto mb-4 text-amber-400" size={40} />
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Join the Greatness Community</h2>
          <p className="text-gray-300 mb-8">Subscribe for exclusive offers, new launches, and Oud insights.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 px-6 py-3 rounded-full bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-amber-500"
            />
            <button className="px-8 py-3 rounded-full bg-amber-600 hover:bg-amber-700 transition-colors font-semibold">
              Subscribe
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-black text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-serif text-white mb-2">Greatness of Oud</h3>
              <p className="text-sm">© 2024 All rights reserved.</p>
            </div>
            <div className="flex gap-6">
              <Facebook className="hover:text-amber-500 cursor-pointer transition" size={20} />
              <Instagram className="hover:text-amber-500 cursor-pointer transition" size={20} />
              <Twitter className="hover:text-amber-500 cursor-pointer transition" size={20} />
              <Youtube className="hover:text-amber-500 cursor-pointer transition" size={20} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;