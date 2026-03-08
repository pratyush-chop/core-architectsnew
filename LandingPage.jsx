
import React from "react";
import { Home, Box, Palette, Building, ChefHat, Phone, Mail, Instagram } from "lucide-react";

const services = [
  { icon: <Home size={32} />, title: "Architectural Floor Plans", description: "Detailed functional floor plans." },
  { icon: <Box size={32} />, title: "3D Architectural Visualization", description: "Photorealistic 3D renders." },
  { icon: <Palette size={32} />, title: "Interior Design Concepts", description: "Modern interior design ideas." },
  { icon: <Building size={32} />, title: "Residential House Design", description: "Custom home design solutions." },
  { icon: <ChefHat size={32} />, title: "Kitchen & Living Design", description: "Modern kitchens and living spaces." }
];

const portfolioImages = [
  { url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c", title: "Modern House Exterior" },
  { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", title: "Contemporary Kitchen" },
  { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0", title: "Luxury Living Room" },
  { url: "https://images.unsplash.com/photo-1600573472591-ee6981cf35b6", title: "Modern Bedroom" }
];

const LandingPage = () => {

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/919209181151");
  };

  return (
    <div>

      <header className="header">
        <h1>Core Architects</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <h2>Modern Architecture & Interior Design</h2>
        <p>Transforming spaces through thoughtful design.</p>
        <button onClick={handleWhatsAppClick}>Get Your Design</button>
      </section>

      <section id="services">
        <h2>Our Services</h2>
        <div className="services">
          {services.map((service, index) => (
            <div key={index} className="service">
              {service.icon}
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="portfolio">
        <h2>Portfolio</h2>
        <div className="portfolio">
          {portfolioImages.map((image, index) => (
            <img key={index} src={image.url} alt={image.title} />
          ))}
        </div>
      </section>

      <section id="contact">
        <h2>Contact Us</h2>
        <p><Phone size={18}/> +91 9209181151</p>
        <p><Mail size={18}/> contact@corearchitects.com</p>
        <p><Instagram size={18}/> @core.architects</p>
      </section>

      <footer>
        <p>© 2026 Core Architects</p>
      </footer>

    </div>
  );
};

export default LandingPage;
