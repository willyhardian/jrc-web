"use client";

import React, { useState, FC, ReactNode } from 'react';
import {
  ChevronDown,
  MapPin,
  Church,
  Calendar,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Menu,
  X
} from 'lucide-react';

// TYPESCRIPT INTERFACES =======================================
// For strongly typing our component props

interface Pastor {
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
}

interface ChurchEvent {
  title: string;
  date: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

// MOCK DATA ===================================================
// Placeholder content to populate the components

const pastorsData: Pastor[] = [
  {
    name: "Pastor John Doe",
    title: "Senior Pastor",
    bio: "Pastor John has been leading our congregation for over 15 years with a passion for community and faith.",
    imageUrl: "https://placehold.co/400x400/E2E8F0/4A5568?text=JD"
  },
  {
    name: "Pastor Jane Smith",
    title: "Associate Pastor",
    bio: "Pastor Jane focuses on youth ministry and outreach, bringing energy and new perspectives to our church.",
    imageUrl: "https://placehold.co/400x400/E2E8F0/4A5568?text=JS"
  },
  {
    name: "Pastor Mark Williams",
    title: "Worship Pastor",
    bio: "Pastor Mark leads our worship team, creating an uplifting and welcoming atmosphere every Sunday.",
    imageUrl: "https://placehold.co/400x400/E2E8F0/4A5568?text=MW"
  }
];

const eventsData: ChurchEvent[] = [
  {
    title: "Community Summer Picnic",
    date: "Saturday, July 20th at 12:00 PM",
    description: "Join us for a day of fun, food, and fellowship at the local park. All are welcome!"
  },
  {
    title: "Youth Group Movie Night",
    date: "Friday, July 26th at 7:00 PM",
    description: "A special movie night for our youth group members. Popcorn and snacks provided."
  },
  {
    title: "Worship and Prayer Night",
    date: "Wednesday, July 31st at 6:30 PM",
    description: "An evening dedicated to worship, prayer, and reflection. A quiet space for all."
  }
];

const faqData: FaqItem[] = [
  {
    question: "What should I wear?",
    answer: "We have a casual and welcoming atmosphere. Please wear whatever makes you feel comfortable. You'll see everything from jeans and t-shirts to suits and dresses."
  },
  {
    question: "What about my kids?",
    answer: "We offer a safe, fun, and engaging children's ministry for kids from infants through 5th grade during our services. Our trained volunteers are excited to welcome your children."
  },
  {
    question: "What is the music like?",
    answer: "Our worship services feature a blend of contemporary and traditional music. We aim for a style that is uplifting, reflective, and accessible to everyone."
  },
  {
    question: "How long are the services?",
    answer: "Our services typically last about 75 minutes. They include music, a relevant message, and a time for community connection."
  }
];


// COMPONENT: Header ===========================================
/**
 * Renders the sticky navigation header for the website.
 * Includes a mobile-responsive menu.
 */
const Header: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ["About", "Ministries", "Events", "Visit Us"];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-gray-800">
              GraceHill Church
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:space-x-8">
            {navLinks.map(link => (
              <a key={link} href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-300">
                {link}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <a href="#" className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition-all duration-300">
              Get Connected
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open Menu">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col items-center space-y-4 py-6">
            {navLinks.map(link => (
              <a key={link} href="#" className="text-gray-600 hover:text-blue-600">
                {link}
              </a>
            ))}
            <a href="#" className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 w-4/5 text-center">
              Get Connected
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};


// COMPONENT: HeroSection ======================================
/**
 * The main hero section with a background image and call-to-action buttons.
 */
const HeroSection: FC = () => (
  <section
    className="relative bg-cover bg-center text-white py-32 md:py-48"
    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1593946231983-3b56b1086a6a?q=80&w=2070&auto=format&fit=crop')" }}
  >
    <div className="absolute inset-0 bg-black opacity-50"></div>
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
        Welcome Home. Find Your Place.
      </h1>
      <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
        A community of faith, hope, and love, dedicated to serving God and our neighbors.
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <a href="#" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto">
          Plan Your Visit
        </a>
        <a href="#" className="bg-white/20 backdrop-blur-sm border border-white text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-white/30 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto">
          Watch a Service
        </a>
      </div>
    </div>
  </section>
);


// COMPONENT: AboutSection =====================================
/**
 * A two-column section introducing the church's story.
 */
const AboutSection: FC = () => (
  <section className="bg-white py-20 md:py-24">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="rounded-lg overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1508388429138-1ae3c1d2931a?q=80&w=1974&auto=format&fit=crop"
            alt="Church community gathering"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Story</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Founded in 1985, GraceHill Church started with a small group of families dedicated to creating a welcoming space for everyone. Over the years, we've grown into a vibrant community, but our core mission remains the same: to love God, love people, and make a difference in our world.
          </p>
          <a href="#" className="text-blue-600 font-semibold hover:underline">
            Learn More About Our Mission →
          </a>
        </div>
      </div>
    </div>
  </section>
);


// COMPONENT: PastorsSection ===================================
/**
 * Displays profiles of the church pastors in a responsive grid.
 */
const PastorsSection: FC = () => (
  <section className="bg-gray-50 py-20 md:py-24">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-12">
        Our leadership team is dedicated to serving our community with love and integrity.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {pastorsData.map((pastor) => (
          <div key={pastor.name} className="bg-white p-6 rounded-lg shadow-lg text-center">
            <img
              src={pastor.imageUrl}
              alt={pastor.name}
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-white shadow-md"
            />
            <h3 className="text-xl font-bold text-gray-800 mb-1">{pastor.name}</h3>
            <p className="text-blue-600 font-semibold mb-3">{pastor.title}</p>
            <p className="text-gray-600 text-sm">{pastor.bio}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);


// COMPONENT: EventsSection ====================================
/**
 * Lists upcoming events with details and icons.
 */
const EventsSection: FC = () => (
  <section className="bg-white py-20 md:py-24">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Upcoming Events & News</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          There's always something happening at GraceHill. Check out what's coming up!
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {eventsData.map((event) => (
          <div key={event.title} className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h3>
            <div className="flex items-center text-gray-600 mb-4 text-sm">
              <Calendar size={16} className="mr-2 text-blue-600" />
              <span>{event.date}</span>
            </div>
            <p className="text-gray-600 mb-5">{event.description}</p>
            <a href="#" className="font-semibold text-blue-600 hover:underline">More Info</a>
          </div>
        ))}
      </div>
    </div>
  </section>
);


// COMPONENT: VisitUsSection ===================================
/**
 * Provides information on service times and location.
 */
const VisitUsSection: FC = () => (
  <section className="bg-gray-800 text-white py-20 md:py-24">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Us This Sunday</h2>
          <div className="flex items-center justify-center md:justify-start space-x-4 mb-4 text-lg">
            <Clock size={20} />
            <span>Sundays at 9:00 AM & 11:00 AM</span>
          </div>
          <div className="flex items-center justify-center md:justify-start space-x-4 mb-6 text-lg">
            <MapPin size={20} />
            <span>123 Faith Avenue, Communityville, ST 54321</span>
          </div>
          <a href="#" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300">
            Get Directions
          </a>
        </div>
        <div className="rounded-lg overflow-hidden shadow-2xl">
          <img
            src="https://placehold.co/800x600/374151/FFFFFF?text=Map+Placeholder"
            alt="Map to church location"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);


// SUB-COMPONENT: FaqItemComponent =============================
/**
 * An individual accordion item for the FAQ section.
 * Manages its own open/closed state.
 */
const FaqItemComponent: FC<{ item: FaqItem }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left text-lg font-semibold text-gray-800"
      >
        <span>{item.question}</span>
        <ChevronDown
          className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          size={24}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}
      >
        <p className="text-gray-600 pr-8">{item.answer}</p>
      </div>
    </div>
  );
};


// COMPONENT: FAQSection =======================================
/**
 * Renders an accordion-style FAQ section.
 */
const FAQSection: FC = () => (
  <section className="bg-white py-20 md:py-24">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Common Questions</h2>
      </div>
      <div className="max-w-3xl mx-auto">
        {faqData.map((faq, index) => (
          <FaqItemComponent key={index} item={faq} />
        ))}
      </div>
    </div>
  </section>
);


// COMPONENT: Footer ===========================================
/**
 * The website footer with contact info, social links, and copyright.
 */
const Footer: FC = () => (
  <footer className="bg-gray-900 text-gray-400">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="text-xl font-bold text-white mb-4">GraceHill Church</h3>
          <p>123 Faith Avenue</p>
          <p>Communityville, ST 54321</p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
          <p>Email: <a href="mailto:contact@gracehill.org" className="hover:text-white">contact@gracehill.org</a></p>
          <p>Phone: (123) 456-7890</p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Connect</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="#" className="hover:text-white"><Facebook size={24} /></a>
            <a href="#" className="hover:text-white"><Instagram size={24} /></a>
            <a href="#" className="hover:text-white"><Youtube size={24} /></a>
            <a href="#" className="hover:text-white"><Twitter size={24} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} GraceHill Church. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
);


// MAIN PAGE COMPONENT =========================================
/**
 * The main landing page component that assembles all other sections.
 * This should be the default export.
 */
export default function ChurchLandingPage() {
  return (
    <div className="bg-gray-50 font-sans">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <PastorsSection />
        <EventsSection />
        <VisitUsSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
