import unionIcon from "/assets/images/Union.svg"
import angleIcon from "/assets/images/angle-icon-1.svg"
import funFact from "/assets/images/fun-fact1.png"
import funFact2 from "/assets/images/fun-fact2.png"
import funFact3 from "/assets/images/fun-fact3.png"
import funFact4 from "/assets/images/fun-fact4.png"
import AnimatedText from "../animated/AnimatedText"

const AboutV2 = () => {
    return (
        <>
            <div className="about-sec" id="about">
                <div className="custom-container">
                    <div className="section-header">
                        <span className="section-subtitle">
                            <img src={unionIcon} alt="About Us" /> About Us
                        </span>
                        <div className="right">
                            <AnimatedText>
                                Founded on the principles of innovation, strategy, and reliability, Adexperto is a skilled team of professionals dedicated to empowering taxi businesses with smarter dispatching, web solutions, and digital growth.
                            </AnimatedText>
                            <AnimatedText>
                                We are dedicated to redefining taxi operations, combining teamwork and expertise to streamline dispatching, enhance efficiency, and deliver unmatched value for every client we partner with.
                            </AnimatedText>
                        </div>
                    </div>

                    {/* Fun Facts   */}
                    <div className="funfacts-wrap">
                    <div data-aos="fade-up" className="funfact-box active">
                        <img src={funFact} alt="funfact" className="overlay" />
                        <div className="funfact-header">
                        <span className="title">Years Experience</span>
                        </div>
                        <div className="funfact-footer">
                        <span className="number">10<span>+</span></span>
                        <img src={angleIcon} alt="icon" />
                        </div>
                    </div>

                    <div data-aos="fade-up" data-aos-delay={200} className="funfact-box">
                        <img src={funFact2} alt="funfact" className="overlay" />
                        <div className="funfact-header">
                        <span className="title">Campaigns Managed</span>
                        </div>
                        <div className="funfact-footer">
                        <span className="number">250<span>+</span></span>
                        <img src={angleIcon} alt="icon" />
                        </div>
                    </div>

                    <div data-aos="fade-up" data-aos-delay={400} className="funfact-box">
                        <img src={funFact3} alt="funfact" className="overlay" />
                        <div className="funfact-header">
                        <span className="title">Affiliate Partners</span>
                        </div>
                        <div className="funfact-footer">
                        <span className="number">120<span>+</span></span>
                        <img src={angleIcon} alt="icon" />
                        </div>
                    </div>

                    <div data-aos="fade-up" data-aos-delay={600} className="funfact-box">
                        <img src={funFact4} alt="funfact" className="overlay" />
                        <div className="funfact-header">
                        <span className="title">Happy Clients</span>
                        </div>
                        <div className="funfact-footer">
                        <span className="number">85<span>+</span></span>
                        <img src={angleIcon} alt="icon" />
                        </div>
                    </div>
                    </div>


                </div>
            </div>
        </>
    );
};

export default AboutV2;