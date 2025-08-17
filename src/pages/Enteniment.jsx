import React from "react";
import "../css/Enteniment.css";
import video from "../assets/large.mp4";
import video1 from"../assets/large2.mp4";
import stickImg from "../assets/newimages1.jpg";
import foundationImg from "../assets/newimages2.jpg";
import smokeImg from "../assets/newimages3.jpg";
import murderbotImg from "../assets/newimages4.jpg";
import musicBanner from "../assets/newimages5.jpg"; // Your blurred Apple Music image

const Enteniment = () => {
  return (
    <>
      {/* First Section: Icons + Intro */}
      <section className="enteniment-content-section">
        <div className="icons">
          <div className="icon">
            <span>Apple One</span>
          </div>
          <div className="icon">
            <span>Apple TV+</span>
          </div>
          <div className="icon">
            <span>Apple Music</span>
          </div>
          <div className="icon">
            <span>Apple Arcade</span>
          </div>
          <div className="icon">
            <span>Apple Podcasts</span>
          </div>
          <div className="icon">
            <span>Apple Books</span>
          </div>
        </div>

        <h1>Meet the A-list of</h1>
        <h2>entertainment.</h2>

        <p>
          Award-winning movies. Binge-worthy shows. Your favourite music
          mastered in Spatial Audio. And the most epic collection of mobile
          games. The best entertainment and experiences live here — only on
          Apple.
        </p>
      </section>

      {/* Second Section: Video */}
      <section className="enteniment-video-section">
        <video
          className="enteniment-video"
          src={video}
          autoPlay
          muted
          loop
          playsInline
        />
      </section>

      {/* Third Section: Featured Shows */}
      <section className="enteniment-featured-section">
        <h2>Featured Shows</h2>
        <div className="featured-grid">
          <div className="card">
            <img src={stickImg} alt="Stick" />
            <h4>Stick</h4>
            <p>Comedy</p>
          </div>
          <div className="card">
            <img src={foundationImg} alt="Foundation" />
            <h4>Foundation</h4>
            <p>Sci-Fi</p>
          </div>
          <div className="card">
            <img src={smokeImg} alt="Smoke" />
            <h4>Smoke</h4>
            <p>Thriller</p>
          </div>
          <div className="card">
            <img src={murderbotImg} alt="Murderbot" />
            <h4>Murderbot</h4>
            <p>Sci-Fi</p>
          </div>
        </div>
      </section>

      {/* Fourth Section: Apple Music Video Banner */}
      <section className="enteniment-music-banner">
        <video
          className="music-banner-video"
          src={video1} // You can use a different video file if needed
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="music-overlay">Apple Music</div>
      </section>
    </>
  );
};

export default Enteniment;
