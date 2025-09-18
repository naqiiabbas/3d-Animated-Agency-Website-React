import btnArrow from "/assets/images/btn-arrow.svg"
// import footerBigLogo from "/assets/images/footer-big-logo.png"
import { Link } from "react-router-dom";

const FooterV1 = () => {
    return (
        <>
            <footer className="footer-area">
                <div className="footer-top">
                    <div className="row">

                        {/* Company Section */}
                        <div className="col-md-3">
                            <div className="footer-widget footer-link">
                                <div className="footer-widget-top">
                                    <h4>COMPANY</h4>
                                    <ul>
                                        <li>
                                            <Link className="with-border" to="/">
                                                <img src={btnArrow} alt="icon" /> Home
                                            </Link>
                                        </li>
                                        <li>
                                            <Link className="with-border" to="/about">
                                                <img src={btnArrow} alt="icon" /> About
                                            </Link>
                                        </li>
                                        <li>
                                            <Link className="with-border" to="/contact">
                                                <img src={btnArrow} alt="icon" /> Contact
                                            </Link>
                                        </li>
                                        <li>
                                            <Link className="with-border" to="/services">
                                                <img src={btnArrow} alt="icon" /> Services
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                                <div className="copyright">
                                    &copy; {(new Date().getFullYear())} ALL RIGHTS RESERVED
                                </div>
                            </div>
                        </div>

                        {/* Contact Section */}
                        <div className="col-md-3">
                            <div className="footer-widget footer-link">
                                <div className="footer-contact-infos">
                                    <div className="footer-widget-top">
                                        <h4>REACH OUT TO US</h4>
                                        <div className="links">
                                            <div className="split-text-anim">
                                                <a data-aos="slide-up" data-aos-duration={700} href="tel:+13323339194" className="with-border"> +1 (332) 333 9194</a>
                                            </div>
                                            <div className="split-text-anim">
                                                <a data-aos="slide-up" data-aos-duration={700} href="mailto:support@adexperto.com" className="with-border">support@adexperto.com</a>
                                            </div>
                                        </div>
                                    </div>
                                    <Link to="/contact" className="theme-btn">
                                        {`Let's Connect`}
                                        <img src={btnArrow} alt="icon" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Social Section */}
                        <div className="col-md-3">
                            <div className="footer-widget footer-link">
                                <div className="footer-widget-top">
                                    <h4>Social</h4>
                                    <ul>
                                        <li>
                                            <a className="with-border" href="#" target="_blank">
                                                <img src={btnArrow} alt="icon" /> Instagram
                                            </a>
                                        </li>
                                        <li>
                                            <a className="with-border" href="#" target="_blank">
                                                <img src={btnArrow} alt="icon" /> Twitter
                                            </a>
                                        </li>
                                        <li>
                                            <a className="with-border" href="#" target="_blank">
                                                <img src={btnArrow} alt="icon" /> Linkedin
                                            </a>
                                        </li>
                                        <li>
                                            <a className="with-border" href="#" target="_blank">
                                                <img src={btnArrow} alt="icon" /> Facebook
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="copyright">
                                    BASED IN UNITED STATES
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div className="footer-bottom">
                    <div className="split-text-anim">
                        <img data-aos="slide-up" data-aos-duration={700} src={footerBigLogo} alt="logo" />
                    </div>
                </div> */}
            </footer>
        </>
    );
};

export default FooterV1;