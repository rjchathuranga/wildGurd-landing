import "./App.css";
import { useEffect, useState } from "react";

function App() {

  // ================= IMAGE ARRAY =================
  const images = [

    "https://images.squarespace-cdn.com/content/v1/5e5413655cc49322ea712111/1583189724616-MCXY731K3WZBFWG3BIE7/shutterstock_759314203.jpg",

    "https://wallpaperaccess.com/full/3558094.jpg",

    "https://wallpaperaccess.com/full/3184397.jpg",

    "https://assets.anantara.com/image/upload/q_auto,f_auto,c_limit,w_1045/media/minor/anantara/images/anantara-golden-triangle-elephant-camp--resort/elephant-camp/apr-2025/anantara-golden-triangle-explorer-arrival-with-elephant-984-x-532.jpg"

  ];

  // ================= IMAGE SLIDER =================
  const [currentImage, setCurrentImage] = useState(0);

  // ================= AUTO SLIDER =================
  useEffect(() => {

    const slider = setInterval(() => {

      setCurrentImage((prev) => (prev + 1) % images.length);

    }, 3000);

    return () => clearInterval(slider);

  }, [images.length]);

  // ================= SCROLL FUNCTION =================
  const scrollToSection = () => {

    const section = document.getElementById("overview-section");

    section.scrollIntoView({

      behavior: "smooth"

    });

  };

  return (

    <div className="main-container">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">

        <h1 className="logo">
          WildGuard
        </h1>

        <div className="nav-buttons">

          <button className="login-btn">
            Login
          </button>

          <button className="register-btn">
            Register
          </button>

        </div>

      </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="hero-section">

        {/* ================= LEFT ================= */}
        <div className="glass-box">

          <h1>
            Realtime Elephant Detection &
            Alert System
          </h1>

          <p>
            WildGuard helps detect elephant
            movements in realtime and instantly
            alerts nearby communities using
            smart monitoring technology.
          </p>

          {/* BUTTON */}
          <button
            className="explore-btn"
            onClick={scrollToSection}
          >

            Explore More

          </button>

        </div>

        {/* ================= RIGHT ================= */}
        <div className="slider-wrapper">

          {
            images.map((image, index) => (

              <img
                key={index}
                src={image}
                alt="WildGuard"
                className={
                  index === currentImage
                    ? "slider-image active"
                    : "slider-image"
                }
              />

            ))
          }

        </div>

      </section>

      {/* ================= PAGE 2 ================= */}
      <section
        className="second-page"
        id="overview-section"
      >

        {/* ================= PROPOSAL ================= */}
        <div className="proposal-section">

          <h1 className="section-title">
            System Overview
          </h1>

          <div className="cards-container">

            {/* CARD 1 */}
            <div className="proposal-card">

              <h2>
                Project Overview
              </h2>

              <p>
                WildGuard provides realtime
                elephant fence breach detection
                and fast safety alerts.
              </p>

            </div>

            {/* CARD 2 */}
            <div className="proposal-card">

              <h2>
                Smart Monitoring
              </h2>

              <p>
                Smart sensing wires monitor
                fence conditions and detect
                elephant movements instantly.
              </p>

            </div>

            {/* CARD 3 */}
            <div className="proposal-card">

              <h2>
                Zone Detection
              </h2>

              <p>
                Fence areas are divided into
                zones for quick breach location
                identification.
              </p>

            </div>

            {/* CARD 4 */}
            <div className="proposal-card">

              <h2>
                ESP32 / Arduino
              </h2>

              <p>
                The system uses ESP32 and
                Arduino technology for
                efficient monitoring.
              </p>

            </div>

            {/* CARD 5 */}
            <div className="proposal-card">

              <h2>
                Community Safety
              </h2>

              <p>
                Instant notifications help
                villages respond quickly and
                reduce Human-Elephant conflicts.
              </p>

            </div>

          </div>

        </div>

        {/* ================= ABOUT + FEEDBACK ================= */}
        <div className="about-section">

          {/* ABOUT */}
          <div className="about-box">

            <h1>
              About Us
            </h1>

            <p>
              We are undergraduate students
              from the University of Ruhuna
              developing innovative wildlife
              protection systems using IoT
              and realtime monitoring
              technologies.
            </p>

            <p>
              Our mission is to improve
              safety for both humans and
              elephants through smart
              solutions.
            </p>

          </div>

          {/* FEEDBACK */}
          <div className="feedback-box">

            <h2>
              Send Feedback
            </h2>

            <input
              type="text"
              placeholder="Enter Your Name"
            />

            <input
              type="email"
              placeholder="Enter Your Email"
            />

            <textarea
              placeholder="Enter Your Feedback"
            ></textarea>

            <button>
              Submit
            </button>

          </div>

        </div>

        {/* ================= FOOTER ================= */}
        <footer className="footer">

          © 2026 WildGuard | University of Ruhuna

        </footer>

      </section>

    </div>

  );

}

export default App;