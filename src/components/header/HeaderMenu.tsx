import { Link } from "react-router-dom";
import logo1 from "/assets/images/Logo-2.png"

const HeaderMenu = () => {
    return (
        <>
            <header className="header-menu-wrap">
                <div className="custom-container">
                    <div className="custom-row">

                        <Link to="/" className="logo">
                            <img src={logo1} alt="logo" />
                        </Link>

                        {/* Navigation menu */}
                        <nav className="navbar">
                            <ul className="menu">
                                <li>
                                    <Link to="/">Home <span /></Link>
                                </li>
                                <li>
                                    <Link to="/services">Services</Link>
                                </li>
                                <li>
                                    <Link to="/about">About Us <span /></Link>
                                </li>
                                <li>
                                    <Link to="/contact">Contact <span /></Link>
                                </li>
                                {/* <li className="dropdown-menu-item">
                                    <Link to="#">All Pages <i className="las la-angle-down" /></Link>
                                    <ul className="dropdown-list">
                                        <li><Link to="/">Home</Link></li>
                                        <li><Link to="/about">About Us</Link></li>
                                        <li><Link to="/service-details/1">Service</Link></li>
                                        <li><Link to="/contact">Contact</Link></li>
                                    </ul>
                                </li> */}
                            </ul>
                        </nav>

                        {/* Header right info */}
                        <div className="header-right-info">
                            <a className="with-border" href="tel:+1234567890">+1 (332) 333 9194</a>
                            <a href="mailto:example@gmail.com">
                                <i className="iconoir-mail-out" />
                            </a>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default HeaderMenu;