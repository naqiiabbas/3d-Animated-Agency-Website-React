import Union from '/assets/images/Union.svg';
import AnimatedText from "../animated/AnimatedText";
import { Link } from "react-router-dom";
import btnArrow from '/assets/images/btn-arrow.svg';

interface DataType {
    name?: string;
    thumbFull1?: string;
    thumbFull2?: string;
    text?: string;
    price?: string;
}

const ServiceDetailsContent = ({ serviceData }: { serviceData: DataType }) => {
    const { name, text } = serviceData



    return (
        <>
            <div className="project-single-wrap service-single-wrap">
                <div className="project-single-header">
                    <div className="section-header">
                        <span className="section-subtitle">
                            <img src={Union} alt="icon" />
                            {name}
                        </span>
                        <AnimatedText>
                            At Adexperto, our approach to brand identity goes beyond convention. We merge strategic insight with creative expertise to shape identities that are visually impactful and truly connect with the right audiences.
                        </AnimatedText>
                    </div>
                </div>
                <div className="project-single-body">
                    <div className="feature-project">
                        <div className="img-box" >
                            <img src={`/assets/images/project-3.png`} alt="project-single" />
                        </div>
                        <div className="feature-project-infos">
                            <div className="feature-project-info-box project-name">
                                <span className="title">Service :</span>
                                <span className="subtitle">{name}</span>
                            </div>
                            <div className="feature-project-info-box project-description">
                                <span className="title">Description:</span>
                                <span className="subtitle">{text}</span>
                            </div>
                            <div className="feature-project-info-box">
                                <span className="title">Expertise:</span>
                                <span className="subtitle">99.99%</span>
                            </div>
                            <div className="feature-project-info-box">
                                <Link to="/contact" className="theme-btn">
                                    GET STARTED
                                    <img src={btnArrow} alt="icon" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ServiceDetailsContent;