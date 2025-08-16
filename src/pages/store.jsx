import React, { useEffect } from "react";
import "../css/store.css";
import AOS from "aos";
import "aos/dist/aos.css";

import image1 from "../assets/new.jpeg";
import image2 from "../assets/new2.jpeg";
import image3 from "../assets/new3.jpeg";
import image4 from "../assets/new4.jpeg";
import image5 from "../assets/new5.jpeg";

import accessory1 from "../assets/new8.jpeg";
import accessory2 from "../assets/new9.jpeg";
import accessory3 from "../assets/new10.jpeg";
import accessory4 from "../assets/new11.jpeg";
import accessory5 from "../assets/new12.jpeg";

import resource1 from "../assets/new14.jpeg";
import resource2 from "../assets/new15.jpeg";
import resource3 from "../assets/new16.jpeg";
import resource4 from "../assets/new8.jpeg";
import resource5 from "../assets/new8.jpeg";

const products = [
  {
    title: "iPad Air",
    description: "Apple Intelligence*",
    price: "From $599.00** with education savings",
    image: image3,
  },
  {
    title: "MacBook Air",
    description: "Apple Intelligence*",
    price: "From $999.00** with education savings",
    image: image4,
  },
  {
    title: "MacBook Pro",
    description: "Apple Intelligence*",
    price: "From $1299.00** with education savings",
    image: image2,
  },
  {
    title: "iPad Pro",
    description: "Apple Intelligence*",
    price: "From $999.00** with education savings",
    image: image5,
  },
  {
    title: "iMac",
    description: "Apple Intelligence*",
    price: "From $1299.00** with education savings",
    image: image1,
  },
];

const accessories = [
  {
    title: "Apple Pencil Pro",
    price: "MRP ₹10900.00 (Incl. of all taxes) with education savings",
    image: accessory1,
  },
  {
    title: 'Smart Folio for iPad Air 11" (M3) - Sage',
    price: "MRP ₹8500.00 (Incl. of all taxes)",
    image: accessory2,
  },
  {
    title: "Magic Keyboard (USB-C) - US English",
    price: "MRP ₹9500.00 (Incl. of all taxes)",
    image: accessory3,
  },
  {
    title: 'Magic Keyboard for iPad Pro 13" (M4) - US English - Black',
    price: "MRP ₹31900.00 (Incl. of all taxes) with education savings",
    image: accessory4,
  },
  {
    title: "Magic Mouse (USB-C) - White Multi-Touch Surface",
    price: "MRP ₹7500.00 (Incl. of all taxes)",
    image: accessory5,
  },
];

const learningResources = [
  {
    title: "Best in class. In college and beyond.",
    description: "Whatever college throws your way, Mac has your back.",
    image: resource1,
  },
  {
    title: "Brush up on Swift.",
    description:
      "Discover tools that take you from your first line of code to building your first app.",
    image: resource2,
  },
  {
    title: "Surprise yourself with what’s possible.",
    description:
      "Our College Essentials video playlist shows how to use your devices to max potential.",
    image: resource3,
  },
  {
    title: "Set your sights high.",
    description:
      "Build your career connections with placement and job opportunities.",
    image: resource4,
  },
  {
    title: "Explore success stories.",
    description:
      "Get inspired by students and educators sharing their breakthroughs with Apple.",
    image: resource5,
  },
];

const Store = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="store">
      <header className="store-header" data-aos="fade-down">
        <h1>
          <span className="green">Education Store.</span> The most powerful
          tools for learning.
        </h1>
      </header>

      {/* Products Section */}
      <section className="limited-offer" data-aos="fade-up">
        <h2>Limited-time offer. Limitless possibilities.</h2>
        <div className="horizontal-scroll">
          {products.map((product, index) => (
            <div key={index} className="card" data-aos="zoom-in">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <p className="price">{product.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Accessories Section */}
      <section className="accessories-section" data-aos="fade-up">
        <h2>
          <strong>Accessories.</strong> Add some electives.
        </h2>
        <div className="horizontal-scroll">
          {accessories.map((item, idx) => (
            <div className="accessory-card" key={idx} data-aos="zoom-in">
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p className="price">{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Resources Section */}
      <section className="learning-resources" data-aos="fade-up">
        <h2>
          <strong>Endless potential.</strong> Take teaching and learning further
          with Apple.
        </h2>
        <div className="horizontal-scroll">
          {learningResources.map((item, idx) => (
            <div className="learning-card" key={idx} data-aos="fade-up">
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Essentials Section */}
      <section className="essentials" data-aos="fade-up">
        <h2>
          Education essentials. For college students, educators, and more.
        </h2>
        <ul>
          <li>🎓 Learn about education savings available only at Apple.</li>
          <li>🎶 Apple Music Student Plan comes with Apple TV+ for free.</li>
          <li>💳 Flexible ways to pay.</li>
          <li>🛠️ Build it just the way you want.</li>
          <li>🔧 Free engraving for personalization.</li>
          <li>💬 Shop one-to-one with a Specialist.</li>
        </ul>
      </section>
    </div>
  );
};

export default Store;
