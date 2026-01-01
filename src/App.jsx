import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, Instagram, Twitter, Linkedin, Menu, X, 
  MapPin, Star, Leaf, Utensils, Users, 
  CheckCircle2, Heart, Wine, Compass, Zap, Camera, 
  Sparkles, Plane, Train, Phone, Mail,
  MessageCircle,   // ← Added for chat bubble icon
  Send             // ← Added for send button in chat
} from 'lucide-react';


/** --- SPECIAL OFFERS & PACKAGES --- **/
const PackagesSection = () => {
  const packages = [
    {
      title: "Honeymoon in Paradise",
      price: "From Rs 1,200",
      features: ["Rose petal decoration", "Private candlelit dinner", "Complimentary Kahwa on deck", "Shikara sunset ride"],
      highlight: true,
    },
    {
      title: "Winter Wonderland",
      price: "From Rs 950",
      features: ["Heated deluxe suite", "Snow-view balcony breakfast", "Hot Kahwa all day", "Guided Gulmarg day trip"],
    },
    {
      title: "Family Houseboat Adventure",
      price: "From Rs1,600",
      features: ["2 connected suites", "Daily Shikara rides", "Kids activities & storytelling", "Family-style Wazwan dinner"],
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Curated Packages</h2>
          <p className="text-neutral-600 text-lg">Limited-time offers crafted for unforgettable memories</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden ${pkg.highlight ? 'ring-4 ring-yellow-600 ring-offset-8' : 'bg-neutral-50'}`}
            >
              {pkg.highlight && (
                <div className="absolute top-4 right-4 bg-yellow-600 text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider z-10">
                  Most Popular
                </div>
              )}
              <div className="p-10">
                <h3 className="text-2xl font-serif mb-4">{pkg.title}</h3>
                <p className="text-3xl font-bold mb-8">{pkg.price}</p>
                <ul className="space-y-3 mb-10">
                  {pkg.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-neutral-600">
                      <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-black text-white py-4 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-neutral-800 transition-colors">
                  Book This Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/** --- 1. ACCOMMODATIONS (ROOMS & HOUSEBOATS) --- **/
const RoomsSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-neutral-400 mb-4">Accommodations</h2>
            <h3 className="text-4xl md:text-5xl font-serif">Serene Stays</h3>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sm font-bold border-b border-black pb-1">View All Rooms <ArrowRight size={16}/></button>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="group cursor-pointer">
            <div className="relative h-[450px] overflow-hidden rounded-sm mb-6">
              <img src="https://newjacqulinehouseboats.com/wp-content/uploads/2024/06/grand-heritage1.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Heritage Lake View Room" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-serif">Heritage Lake View Suite</h4>
                <p className="text-neutral-400 text-sm mt-1">Starting from $350 / Night</p>
              </div>
              <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
            </div>
          </div>
          <div className="group cursor-pointer">
            <div className="relative h-[450px] overflow-hidden rounded-sm mb-6">
              <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/5e/6a/09/honeymoon-room.jpg?w=900&h=500&s=1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Honeymoon Houseboat Room" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-serif">Deluxe Houseboat Suite</h4>
                <p className="text-neutral-400 text-sm mt-1">Starting from $450 / Night</p>
              </div>
              <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
            </div>
          </div>
          <div className="group cursor-pointer">
            <div className="relative h-[450px] overflow-hidden rounded-sm mb-6">
              <img src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/610504618.jpg?k=7d5d69367651116b0efee6ef73fa6eefb17464818b781d577787f7d041b2e97e&o=" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Swan Houseboat Room" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-serif">Royal Walnut Wood Suite</h4>
                <p className="text-neutral-400 text-sm mt-1">Starting from $600 / Night</p>
              </div>
              <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/** --- 2. ABOUT THE HOTEL (NEW) --- **/
const AboutSection = () => (
  <section className="py-24 bg-neutral-50">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Welcome to <br/><span className="italic">Paradise Kashmir</span></h2>
        <p className="text-neutral-600 text-lg mb-6 leading-relaxed">
          Since 1950, Paradise Kashmir has been the most beloved luxury houseboat retreat on the shimmering waters of Dal Lake, Srinagar. 
          Each of our handcrafted houseboats blends timeless Kashmiri walnut wood carvings with modern comfort, offering you an unforgettable stay in the heart of "Heaven on Earth".
        </p>
        <p className="text-neutral-600 text-lg mb-8 leading-relaxed">
          Wake up to the gentle lapping of the lake, watch the sunrise over snow-capped mountains, and experience warm Kashmiri hospitality that makes every guest feel like family. 
          Whether you're here for a romantic getaway, family vacation, or destination wedding, we promise memories that will last a lifetime.
        </p>
        <button className="bg-black text-white px-8 py-4 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-neutral-800 transition-colors">
          Our Story
        </button>
      </div>
      <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
        <img 
          src="https://www.kashmirhouseboats.com/images/slider/1.jpg" 
          className="w-full h-full object-cover" 
          alt="Paradise Kashmir Houseboat at sunset" 
        />
      </div>
    </div>
  </section>
);

/** --- VIRTUAL TOUR SECTION (Add after Hero or inside RoomsSection) --- **/
const VirtualTourSection = () => (
  <section className="py-24 bg-neutral-50">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-serif mb-6">Explore Paradise in 360°</h2>
        <p className="text-neutral-600 text-lg max-w-3xl mx-auto">
          Step inside our heritage houseboats, feel the walnut wood carvings, and experience the gentle sway on Dal Lake — all from the comfort of your home.
        </p>
      </div>

      {/* Replace the src with your actual Kuula/Matterport embed link */}
      <div className="relative h-96 md:h-screen max-h-screen rounded-2xl overflow-hidden shadow-2xl">
        <iframe
          src="https://kuula.co/share/collection/7Xq9k?logo=1&info=1&fs=1&vr=0&zoom=1&sd=1&thumbs=1&inst=0"
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen
          title="360° Virtual Tour of Paradise Kashmir Houseboats"
        ></iframe>
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-neutral-500 italic">Drone sunrise Shikara ride coming soon...</p>
      </div>
    </div>
  </section>
);

/** --- 3. CULINARY EXPERIENCE --- **/
const DiningSection = () => (
  <section className="py-24 bg-[#0f1113] text-white">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
      <div className="order-2 md:order-1 relative">
        <div className="grid grid-cols-2 gap-4">
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/be/Kashmiri_cuisine_waazwan.jpg" className="rounded-lg translate-y-12" alt="Wazwan Feast" />
          <img src="https://i.ytimg.com/vi/nFjjrCdBdjg/sddefault.jpg" className="rounded-lg" alt="Traditional Kashmiri Dishes" />
        </div>
      </div>
      <div className="order-1 md:order-2">
        <Utensils className="text-yellow-600 mb-6" size={32} />
        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">A Feast of <br/> <span className="italic">Kashmiri Flavors</span></h2>
        <p className="text-neutral-400 text-lg mb-8 leading-relaxed">Experience the legendary Wazwan – a multi-course meal crafted by master chefs using age-old recipes and the finest local spices.</p>
        <div className="space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h5 className="font-bold text-sm tracking-widest uppercase text-yellow-500">The Lotus Pavilion</h5>
            <p className="text-xs text-neutral-500 mt-1">Authentic Wazwan Dining • 7:00 PM - 11:00 PM</p>
          </div>
          <div className="border-b border-white/10 pb-4">
            <h5 className="font-bold text-sm tracking-widest uppercase text-yellow-500">Saffron Terrace</h5>
            <p className="text-xs text-neutral-500 mt-1">Kahwa & Light Bites • All Day</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/** --- 4. SPA & WELLNESS --- **/
const SpaSection = () => (
  <section className="py-24 bg-neutral-50">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <div>
        <Heart className="text-rose-600 mb-6" size={36} />
        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Haven of <br/> <span className="italic">Tranquility</span></h2>
        <p className="text-neutral-600 text-lg mb-10 leading-relaxed">Indulge in therapies inspired by ancient Himalayan traditions, surrounded by breathtaking views of snow-capped peaks.</p>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h5 className="font-bold uppercase text-xs tracking-widest text-rose-600 mb-2">Signature Treatments</h5>
            <ul className="space-y-2 text-sm text-neutral-500">
              <li>• Saffron & Walnut Scrub</li>
              <li>• Hot Stone Therapy</li>
              <li>• Aromatherapy Massage</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold uppercase text-xs tracking-widest text-rose-600 mb-2">Facilities</h5>
            <ul className="space-y-2 text-sm text-neutral-500">
              <li>• Himalayan Salt Sauna</li>
              <li>• Indoor Heated Pool</li>
              <li>• Yoga Pavilion</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="relative h-[600px] rounded-2xl overflow-hidden">
        <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/3a/04/1a/the-khyber-himalayan.jpg?w=900&h=-1&s=1" className="w-full h-full object-cover" alt="Khyber Himalayan Spa" />
      </div>
    </div>
  </section>
);

/** --- 5. TRADITIONAL BEVERAGES --- **/
const BeveragesSection = () => (
  <section className="py-24 bg-[#f9f7f2]">
    <div className="container mx-auto px-6 text-center max-w-3xl">
      <Wine className="mx-auto mb-6 text-red-900" size={32} />
      <h2 className="text-4xl font-serif mb-6">The Kahwa Lounge</h2>
      <p className="text-neutral-600 mb-10">Savor the warmth of traditional Kashmiri Kahwa – green tea infused with saffron, cardamom, and almonds – in our cozy lounge overlooking Dal Lake.</p>
      <div className="relative h-96 rounded-xl overflow-hidden">
        <img src="https://i0.wp.com/lovelaughmirch.com/wp-content/uploads/2014/02/Kashmiri-Chai-_4.jpg?fit=1728%2C1152&ssl=1" className="w-full h-full object-cover" alt="Kashmiri Kahwa" />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="bg-white text-black px-8 py-3 rounded-full font-bold text-xs tracking-widest uppercase hover:bg-black hover:text-white transition-all">Discover More</button>
        </div>
      </div>
    </div>
  </section>
);

/** --- GALLERY SECTION --- **/
const GallerySection = () => {
  const categories = [
    { name: "Houseboat Interiors", count: 12, img: "https://newjacqulinehouseboats.com/wp-content/uploads/2024/06/grand-heritage1.jpg" },
    { name: "Dal Lake Sunsets", count: 18, img: "https://www.kashmirhouseboats.com/images/slider/1.jpg" },
    { name: "Wazwan Dining", count: 10, img: "https://upload.wikimedia.org/wikipedia/commons/b/be/Kashmiri_cuisine_waazwan.jpg" },
    { name: "Guest Experiences", count: 15, img: "https://www.tourmyindia.com/states/jammu-kashmir/image/shikara-ride-jk2.jpg" },
    { name: "Seasons in Kashmir", count: 20, img: "https://kashmirhouseboats.net/images/blog_images/blog-family-friendly-kashmir-houseboat-packages-1639902638.jpg" },
  ];

  return (
    <section className="py-24 bg-neutral-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Gallery</h2>
          <p className="text-neutral-600 text-lg">Moments captured from the heart of Paradise</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <div key={i} className="group cursor-pointer relative h-96 rounded-2xl overflow-hidden">
              <img src={cat.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={cat.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-serif mb-1">{cat.name}</h3>
                <p className="text-sm opacity-80">{cat.count} photos & videos</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/** --- 6. SUSTAINABILITY --- **/
const SustainabilitySection = () => (
  <section className="py-24 bg-white overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="bg-emerald-950 rounded-[3rem] p-12 md:p-24 text-white flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <Leaf className="text-emerald-400 mb-6" size={40} />
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Guardian of <span className="italic">Paradise</span></h2>
          <p className="text-emerald-100/70 text-lg mb-8">We are committed to preserving Kashmir's pristine beauty through eco-friendly practices and supporting local artisans.</p>
          <ul className="grid grid-cols-2 gap-6">
            <li className="flex items-center gap-3 text-sm font-semibold"><CheckCircle2 size={18} className="text-emerald-400"/> Solar Powered</li>
            <li className="flex items-center gap-3 text-sm font-semibold"><CheckCircle2 size={18} className="text-emerald-400"/> Zero Plastic</li>
            <li className="flex items-center gap-3 text-sm font-semibold"><CheckCircle2 size={18} className="text-emerald-400"/> Local Sourcing</li>
            <li className="flex items-center gap-3 text-sm font-semibold"><CheckCircle2 size={18} className="text-emerald-400"/> Community Support</li>
          </ul>
        </div>
        <div className="flex-1 relative">
          <img src="https://kashmirhouseboats.net/images/blog_images/blog-family-friendly-kashmir-houseboat-packages-1639902638.jpg" className="rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500" alt="Snowy Houseboats on Dal Lake" />
        </div>
      </div>
    </div>
  </section>
);

/** --- 7. CURATED EXPERIENCES --- **/
const ActivitiesSection = () => (
  <section className="py-24 bg-neutral-50">
    <div className="container mx-auto px-6">
      <h2 className="text-center text-4xl font-serif mb-16">Paradise Experiences</h2>
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { title: "Shikara Ride", icon: <Compass />, img: "https://www.tourmyindia.com/states/jammu-kashmir/image/shikara-ride-jk2.jpg" },
          { title: "Gulmarg Skiing", icon: <Zap />, img: "https://www.powderhounds.com/site/DefaultSite/filesystem/images/India/Gulmarg/Overview/01.jpg" },
          { title: "Mughal Gardens Tour", icon: <Camera />, img: "https://brownchinarkashmir.com/wp-content/uploads/2025/04/Shikara-Rides_brown_chinar_kashmir.webp" },
          { title: "Yoga by the Lake", icon: <Heart />, img: "https://www.flamingotravels.net/_next/image?url=https%3A%2F%2Fimgcdn.flamingotravels.co.in%2FImages%2FPlacesOfInterest%2FShikara-Ride.jpg&w=1080&q=90" }
        ].map((act, i) => (
          <div key={i} className="relative h-80 group overflow-hidden rounded-xl">
            <img src={act.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <div className="mb-2 opacity-70">{act.icon}</div>
              <h4 className="font-bold uppercase text-xs tracking-tighter">{act.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/** --- 8. EVENTS & CELEBRATIONS --- **/
const EventsSection = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-6 text-center">
      <Users className="mx-auto mb-6 text-neutral-700" size={36} />
      <h2 className="text-4xl md:text-5xl font-serif mb-8">Unforgettable <span className="italic">Moments</span></h2>
      <p className="text-neutral-600 max-w-3xl mx-auto mb-12 text-lg">Host your dream wedding or special event amidst the majestic Himalayas and serene lakes of Kashmir.</p>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="relative h-80 rounded-xl overflow-hidden">
          <img src="https://jkltravels.com/wp-content/uploads/2025/10/Gulmarg-Wedding-Venues-%E2%80%93-Luxury-Hill-Weddings-in-Kashmir.jpg" className="w-full h-full object-cover" alt="Hill Wedding" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
            <h4 className="text-white font-serif text-2xl">Destination Weddings</h4>
          </div>
        </div>
        <div className="relative h-80 rounded-xl overflow-hidden">
          <img src="https://jkltravels.com/wp-content/uploads/2025/09/Destination-Weddings-in-Kashmir-2025-2026-Plan-Your-Dream-Wedding-in-Paradise-with-JKL-Travels-800x540.jpg" className="w-full h-full object-cover" alt="Kashmir Celebration" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
            <h4 className="text-white font-serif text-2xl">Celebrations</h4>
          </div>
        </div>
        <div className="relative h-80 rounded-xl overflow-hidden">
          <img src="https://c8.alamy.com/comp/DW770W/india-kashmir-srinagar-winter-snow-clad-houseboat-and-shikara-butts-DW770W.jpg" className="w-full h-full object-cover" alt="Winter Event" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
            <h4 className="text-white font-serif text-2xl">Winter Gatherings</h4>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/** --- 9. ART & HANDICRAFTS --- **/
const ArtGallery = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-6 flex flex-col md:flex-row gap-12">
      <div className="md:w-1/3">
        <h2 className="text-3xl font-serif mb-6">Kashmiri <br/> Craftsmanship</h2>
        <p className="text-neutral-500 mb-6">Discover exquisite Pashmina shawls, intricate papier-mâché, and hand-knotted carpets – timeless treasures from local artisans.</p>
        <button className="bg-black text-white px-8 py-3 rounded-md text-xs font-bold uppercase tracking-widest">Explore Gallery</button>
      </div>
      <div className="md:w-2/3 grid grid-cols-3 gap-4">
        <div className="h-96 bg-neutral-100 rounded-lg overflow-hidden">
          <img src="https://blog.pashmina.com/wp-content/uploads/2024/12/eedd.jpg" className="w-full h-full object-cover" />
        </div>
        <div className="h-96 bg-neutral-100 rounded-lg overflow-hidden translate-y-8">
          <img src="https://oaklores.com/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-21-at-20.16.12_14dedfdb.jpg" className="w-full h-full object-cover" />
        </div>
        <div className="h-96 bg-neutral-100 rounded-lg overflow-hidden">
          <img src="https://www.kashmironline.com/culture/images/Papier%20Mache.jpg" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </section>
);

/** --- 10. GUEST TESTIMONIALS --- **/
const TestimonialsSection = () => (
  <section className="py-24 bg-[#0f1113] text-white">
    <div className="container mx-auto px-6">
      <h2 className="text-center text-4xl md:text-5xl font-serif mb-16">Whispers from <span className="italic">Paradise</span></h2>
      <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
        {[
          { name: "Aisha Rahman", text: "Staying on the houseboat felt like living in a dream. The serenity of Dal Lake is unmatched." },
          { name: "Raj Singh", text: "The Wazwan dinner was exquisite, and the staff's warmth made us feel like family." },
          { name: "Emma Wilson", text: "Kashmir's beauty and the hotel's luxury created memories we'll cherish forever." }
        ].map((t, i) => (
          <div key={i} className="text-center">
            <Star className="mx-auto mb-4 text-yellow-500" size={24} fill="currentColor" />
            <p className="text-lg italic mb-8 text-neutral-300">"{t.text}"</p>
            <p className="font-serif text-sm opacity-70">— {t.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/** --- 11. LOCATION & ARRIVAL --- **/
const LocationSection = () => (
  <section className="py-24 bg-neutral-50">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <div>
        <MapPin className="text-neutral-700 mb-6" size={36} />
        <h2 className="text-4xl md:text-5xl font-serif mb-8">In the Embrace of <br/> <span className="italic">Dal Lake</span></h2>
        <p className="text-neutral-600 mb-8">Just 30 minutes from Srinagar Airport, we offer private Shikara transfers and seamless arrivals to the heart of Kashmir.</p>
        <div className="space-y-4">
          <div className="flex gap-4">
            <Plane className="text-neutral-500" size={20} />
            <div>
              <p className="font-bold text-sm">By Air</p>
              <p className="text-xs text-neutral-500">Direct flights to Srinagar</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Train className="text-neutral-500" size={20} />
            <div>
              <p className="font-bold text-sm">By Rail</p>
              <p className="text-xs text-neutral-500">Scenic journey to Jammu, then drive</p>
            </div>
          </div>
        </div>
      </div>
      <div className="h-[500px] rounded-2xl overflow-hidden shadow-2xl">
        <img src="https://c8.alamy.com/comp/GD59K2/overview-of-dal-lake-from-top-srinagar-kashmir-GD59K2.jpg" className="w-full h-full object-cover" alt="Aerial View of Dal Lake" />
      </div>
    </div>
  </section>
);

/** --- 12. CONTACT SECTION (NEW) --- **/
const ContactSection = () => (
  <section className="py-24 bg-neutral-50">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Get in Touch</h2>
        <p className="text-neutral-600 max-w-2xl mx-auto text-lg">We would love to hear from you. Reach out for reservations, inquiries, or to plan your dream stay in Paradise.</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
        <div className="space-y-12">
          <div>
            <h3 className="text-2xl font-serif mb-8">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin size={24} className="text-yellow-600 flex-shrink-0" />
                <div>
                  <p className="font-bold">Address</p>
                  <p className="text-neutral-600">Golden Dal Lake, Boulevard Road,<br/>Srinagar, Jammu & Kashmir - 190001<br/>India</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone size={24} className="text-yellow-600 flex-shrink-0" />
                <div>
                  <p className="font-bold">Phone</p>
                  <p className="text-neutral-600">+91 194 250 1234<br/>+91 9906 123 456 (WhatsApp)</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail size={24} className="text-yellow-600 flex-shrink-0" />
                <div>
                  <p className="font-bold">Email</p>
                  <p className="text-neutral-600">reservations@paradisekashmir.com<br/>info@paradisekashmir.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://c8.alamy.com/comp/B70E4K/aerial-view-of-houseboats-in-a-lake-dal-lake-srinagar-jammu-and-kashmir-B70E4K.jpg" 
              className="w-full h-full object-cover" 
              alt="Aerial view of Dal Lake with houseboats" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        </div>
        
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl">
          <h3 className="text-2xl font-serif mb-8">Send us a Message</h3>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="First Name" className="border-b border-neutral-300 pb-3 focus:border-black outline-none transition-all" />
              <input type="text" placeholder="Last Name" className="border-b border-neutral-300 pb-3 focus:border-black outline-none transition-all" />
            </div>
            <input type="email" placeholder="Email Address" className="w-full border-b border-neutral-300 pb-3 focus:border-black outline-none transition-all" />
            <input type="tel" placeholder="Phone Number" className="w-full border-b border-neutral-300 pb-3 focus:border-black outline-none transition-all" />
            <textarea rows={5} placeholder="Your Message" className="w-full border-b border-neutral-300 pb-3 focus:border-black outline-none transition-all resize-none"></textarea>
            <button type="submit" className="w-full bg-black text-white py-4 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-neutral-800 transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

/** --- FAQ SECTION --- **/
const FAQSection = () => {
  const faqs = [
    { q: "Is it safe to stay on a houseboat in winter?", a: "Yes, all our houseboats are equipped with central heating, hot water, and safe bukharis (traditional heaters). We have operated safely for over 70 years in all seasons." },
    { q: "How do I reach the houseboat from Srinagar Airport?", a: "We provide complimentary Shikara transfers from the boulevard. Taxi from airport takes ~30 minutes. Full pickup service available on request." },
    { q: "Do you have WiFi and electricity?", a: "Yes, high-speed WiFi and 24/7 power backup are available on all houseboats." },
    { q: "What is the best time to visit Kashmir?", a: "Summer (May–Aug) for lush greenery, Autumn (Sep–Nov) for golden chinar leaves, Winter (Dec–Feb) for snow and serenity." },
    { q: "Can you accommodate vegetarian or special diets?", a: "Absolutely. Our chefs specialize in both vegetarian and non-vegetarian Wazwan, Jain meals, and other dietary requirements." },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-neutral-200 pb-6">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left flex justify-between items-center py-4 group"
              >
                <h4 className="text-lg font-serif group-hover:text-yellow-600 transition-colors">{faq.q}</h4>
                <ArrowRight size={20} className={`transition-transform ${openIndex === i ? 'rotate-90' : ''}`} />
              </button>
              {openIndex === i && (
                <p className="text-neutral-600 pb-6 pr-8 leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/** --- 13. AWARDS --- **/
const AwardsSection = () => (
  <section className="py-16 border-y border-neutral-100 bg-white">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-40 grayscale">
        <div className="text-center font-serif text-2xl font-bold italic text-neutral-800">Condé Nast</div>
        <div className="text-center font-serif text-2xl font-bold text-neutral-800">Travel + Leisure</div>
        <div className="text-center font-serif text-2xl font-bold text-neutral-800 tracking-tighter uppercase">Lonely Planet</div>
        <div className="text-center font-serif text-2xl font-bold text-neutral-800">TripAdvisor</div>
      </div>
    </div>
  </section>
);

/** --- 14. NEWSLETTER --- **/
const Newsletter = () => (
  <section className="py-24 bg-black text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 p-24 opacity-10">
      <Sparkles size={300} />
    </div>
    <div className="container mx-auto px-6 text-center relative z-10">
      <h2 className="text-4xl font-serif mb-6">Join Our Paradise Circle</h2>
      <p className="text-neutral-400 mb-10 max-w-xl mx-auto">Subscribe for exclusive offers, seasonal updates, and special Kashmir experiences.</p>
      <div className="flex flex-col md:flex-row justify-center items-center gap-4 max-w-md mx-auto">
        <input type="email" placeholder="Email Address" className="bg-white/10 border border-white/20 px-6 py-4 rounded-full w-full outline-none focus:bg-white/20 transition-all" />
        <button className="bg-white text-black px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-yellow-500 transition-colors w-full md:w-auto">Subscribe</button>
      </div>
    </div>
  </section>
);



/** --- AI CHAT BOX COMPONENT (NO IMPORTS HERE!) --- **/
const AIChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Namaste! 👋 Welcome to Paradise Kashmir Houseboats on Dal Lake.", sender: "bot" },
    { text: "I'm your virtual assistant. How can I help you today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      let botReply = "Thank you for your question! For personalized assistance and bookings, please contact us:";

      const lowerInput = input.toLowerCase();
      if (lowerInput.includes("price") || lowerInput.includes("rate") || lowerInput.includes("cost")) {
        botReply = "Our suites start from $350/night. Prices vary by season. Let me connect you:";
      } else if (lowerInput.includes("available") || lowerInput.includes("booking") || lowerInput.includes("date")) {
        botReply = "I'd love to check availability for your dates! Please contact us:";
      } else if (lowerInput.includes("winter") || lowerInput.includes("snow")) {
        botReply = "Yes, we are fully heated in winter with magical snow views!";
      } else if (lowerInput.includes("honeymoon") || lowerInput.includes("package")) {
        botReply = "Our Honeymoon in Paradise package is very popular!";
      }

      setMessages(prev => [...prev, { text: botReply, sender: "bot" }]);

      setTimeout(() => {
        setMessages(prev => [...prev, {
          text: (
            <div className="space-y-4">
              <p className="font-bold text-yellow-600">Contact Us Directly:</p>
              <a href="tel:+919906123456" className="flex items-center gap-3 text-white hover:text-yellow-400">
                <Phone size={18} /> +91 9906 123 456
              </a>
              <a href="https://wa.me/919906123456" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white hover:text-yellow-400">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.902.906-3.693-.222-.335a9.82 9.82 0 01-1.417-5.025 9.92 9.92 0 0114.041-8.942 9.92 9.92 0 017.053 17.053 9.92 9.92 0 01-8.942 1.418z"/>
                </svg>
                WhatsApp Chat
              </a>
              <a href="mailto:reservations@paradisekashmir.com" className="flex items-center gap-3 text-white hover:text-yellow-400">
                <Mail size={18} /> reservations@paradisekashmir.com
              </a>
            </div>
          ), sender: "contact"
        }]);
      }, 800);
    }, 1000);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-yellow-600 text-black p-4 rounded-full shadow-2xl hover:bg-yellow-500 hover:scale-110 transition-all"
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[520px] bg-neutral-900 text-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-yellow-600 p-6 text-center">
            <h3 className="text-xl font-serif">Paradise Assistant</h3>
            <p className="text-sm opacity-80">Online • Instant Reply</p>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={msg.sender === "user" ? "text-right" : "text-left"}>
                <div className={`inline-block max-w-xs px-5 py-3 rounded-2xl ${
                  msg.sender === "user" ? "bg-yellow-600 text-black" :
                  msg.sender === "contact" ? "bg-neutral-800" : "bg-neutral-700"
                }`}>
                  {typeof msg.text === "string" ? msg.text : msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-neutral-700 flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
              className="flex-1 bg-neutral-800 rounded-full px-5 py-3 outline-none focus:ring-2 focus:ring-yellow-600"
            />
            <button onClick={handleSend} className="bg-yellow-600 text-black p-3 rounded-full hover:bg-yellow-500">
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-white min-h-screen font-sans text-neutral-900 selection:bg-black selection:text-white">
      {/* NAVIGATION */}
      <nav className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center transition-all duration-500 ${scrolled ? 'bg-white shadow-lg py-4 text-black' : 'text-white'}`}>
        <h1 className="text-2xl font-bold font-serif">PARADISE KASHMIR</h1>
        <div className="flex items-center gap-6">
          <button className="hidden md:block text-[10px] font-bold uppercase tracking-widest opacity-80">Check Availability</button>
          <button onClick={() => setMenuOpen(true)} className={`p-3 rounded-full transition-colors ${scrolled ? 'bg-black text-white' : 'bg-white text-black'}`}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`fixed inset-0 bg-black z-[100] transition-transform duration-700 ${menuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <button onClick={() => setMenuOpen(false)} className="absolute top-10 right-10 text-white"><X size={40} /></button>
        <div className="h-full flex flex-col justify-center items-center gap-8 text-white text-4xl font-serif">
          {['Rooms', 'Dining', 'Spa', 'Experiences', 'Contact'].map(link => (
            <a key={link} href="#" onClick={() => setMenuOpen(false)} className="hover:italic transition-all">{link}</a>
          ))}
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="relative h-screen w-full bg-black flex flex-col justify-center items-center text-center overflow-hidden">
        <img 
          src="https://i.ytimg.com/vi/VYmK9v-VV3M/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLASQ1RrZ09nw8aYgJfcWzEyOk8qng" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105" 
          alt="Dal Lake Kashmir" 
        />
        <div className="relative z-10 text-white px-6">
          <h1 className="text-5xl md:text-[8vw] font-serif leading-tight mb-6">Heaven on <br/> Earth</h1>
          <p className="text-lg md:text-xl font-light opacity-80 tracking-[0.5em] uppercase">Est. 1950 • Srinagar, Kashmir</p>
        </div>
      </section>

      {/* BOOKING PANEL */}
      <div className="relative -mt-16 z-20 flex justify-center px-6">
        <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 border border-neutral-100">
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-6 w-full">
            <div className="border-b md:border-b-0 md:border-r border-neutral-200 pb-2 md:pb-0">
              <span className="text-[10px] uppercase font-bold text-neutral-400 block mb-1">Check In</span>
              <input type="date" className="bg-transparent text-sm font-bold outline-none w-full" />
            </div>
            <div className="border-b md:border-b-0 md:border-r border-neutral-200 pb-2 md:pb-0">
              <span className="text-[10px] uppercase font-bold text-neutral-400 block mb-1">Check Out</span>
              <input type="date" className="bg-transparent text-sm font-bold outline-none w-full" />
            </div>
            <div className="w-full">
              <span className="text-[10px] uppercase font-bold text-neutral-400 block mb-1">Guests</span>
              <select className="bg-transparent text-sm font-bold outline-none w-full">
                <option>2 Adults</option>
                <option>1 Adult</option>
                <option>Family</option>
              </select>
            </div>
          </div>
          <button className="w-full md:w-auto px-12 py-4 bg-black text-white rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-neutral-800 transition-colors">
            Check Availability
          </button>
        </div>
      </div>

      

      <main>
        <PackagesSection />
        <AboutSection />
        <VirtualTourSection />
        <RoomsSection />
        <DiningSection />
        <SpaSection />
        <BeveragesSection />
        <GallerySection />
        <SustainabilitySection />
        <ActivitiesSection />
        <EventsSection />
        <ArtGallery />
        <TestimonialsSection />
        <LocationSection />
        <ContactSection />
        <FAQSection />
        <AwardsSection />
        <Newsletter />
      </main>


    {/* FLOATING ELEMENTS - OUTSIDE <main> */}

      {/* 1. AI Chat Box - Round yellow bubble at very bottom */}
      <AIChatBox />

     


      {/* FOOTER - OUTSIDE <main> */}
      <footer className="bg-neutral-950 text-white pt-24 pb-12 px-6 md:px-20">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-5xl font-serif mb-6 tracking-tighter">PARADISE KASHMIR</h2>
            <p className="text-neutral-500 max-w-sm mb-8">A timeless retreat on the serene waters of Dal Lake, blending luxury with Kashmiri heritage.</p>
            <div className="flex gap-6">
              <Instagram size={20} className="cursor-pointer hover:text-yellow-500 transition-colors" /> 
              <Twitter size={20} className="cursor-pointer hover:text-yellow-500 transition-colors" /> 
              <Linkedin size={20} className="cursor-pointer hover:text-yellow-500 transition-colors" />
            </div>
          </div>
          <div>
            <h4 className="font-bold uppercase text-[10px] tracking-widest text-neutral-500 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm font-bold opacity-60">
              {['About Us', 'Houseboats', 'Dining', 'Spa', 'Experiences'].map(l => (
                <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-[10px] tracking-widest text-neutral-500 mb-6">Contact</h4>
            <p className="text-sm opacity-60 leading-loose">Dal Lake, Srinagar,<br/>Jammu & Kashmir - 190001<br/>reservations@paradisekashmir.com<br/>+91 194 250 1234</p>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 text-center text-[10px] text-neutral-600 uppercase tracking-[0.3em]">
          © 2026 Paradise Kashmir. Heaven on Earth.
        </div>
      </footer>
    </div>
  );
}
