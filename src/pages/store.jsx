import React, { useEffect } from "react";
import "../css/store.css";
import AOS from "aos";
import "aos/dist/aos.css";
import image1 from "../assets/new.jpeg";
import image2 from "../assets/new2.jpeg";
import image3 from "../assets/new3.jpeg";
import image4 from "../assets/new4.jpeg";
import image5 from "../assets/new5.jpeg";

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

      <section className="limited-offer" data-aos="fade-up">
        <h2>Limited-time offer. Limitless possibilities.</h2>
        <div className="product-cards">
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
