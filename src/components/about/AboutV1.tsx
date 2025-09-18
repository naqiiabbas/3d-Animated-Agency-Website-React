import unionIcon from "/assets/images/Union.svg"
import AnimatedText from "../animated/AnimatedText"
import FactData from "../../jsonData/fact/FactData.json"
import SingleFactV1 from "./SingleFactV1"

const AboutV1 = () => {
    return (
        <>
            <div className="about-sec" id="about">
                <div className="custom-container">
                    <div className="section-header">
                        <span className="section-subtitle">
                            <img src={unionIcon} alt="About Us" /> About Us
                        </span>
                        <AnimatedText>
                            Built on strategy, innovation, and trust, Adexperto is a dedicated team of marketing specialists focused on driving growth through affiliate management, Google Ads, and impactful social campaigns that deliver measurable success.
                        </AnimatedText>
                    </div>
                    <div className="funfacts-wrap">
                        {FactData.map(fact =>
                            <SingleFactV1 fact={fact} key={fact.id} />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default AboutV1;