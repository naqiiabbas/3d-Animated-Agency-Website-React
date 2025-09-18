import { useState, useEffect } from "react";
import btnArrowIcon from "/assets/images/btn-arrow.svg";
import { Link } from "react-router-dom";

const HeroV1 = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768); // breakpoint for mobile
    };

    handleResize(); // check on load
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="hero-sec" id="hero">
      <div className="custom-container">
        <div className="hero-inner">

          {/* Video / 3D Section */}
          <div className="hero-video">
            {isMobile ? (
              <video loop muted autoPlay>
                <source src="/assets/video/hero-video.mp4" type="video/mp4" />
              </video>
            ) : (
              <iframe
                src="https://my.spline.design/orb-yZkiAxUlk0bvdbPOrNCwP4RV/"
                frameBorder="0"
                width="100%"
                height="100%"
                style={{ border: "none" }}
              ></iframe>
            )}
          </div>

          <div className="hero-top">
            {/* Hero Description */}
            <div className="hero-top-desc">
              <p>
                “At Adexperto, we believe that strategy is the foundation of growth. As a performance-driven marketing partner, we specialize in turning business goals into measurable results.
              </p>
              <p>
                Whether it’s managing affiliate programs, optimizing Google Ads, or running targeted social campaigns, we bring the same focus, precision, and commitment to every project.”
              </p>
            </div>

            {/* Author Information */}
            <div className="author-info">
              <h4>Zeeshan Habib | Raza Dilber</h4>
              <span>Partners at Adexperto</span>
            </div>
          </div>

          {/* Hero Bottom Section */}
          <div className="hero-bottom">
            <div className="left">
              <h2>Strategy</h2>
              <h2>Drives Growth</h2>
            </div>

            {/* Button Section */}
            <Link to="/contact" className="theme-btn">
              {`Let's Connect`}
              <img src={btnArrowIcon} alt="icon" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroV1;
