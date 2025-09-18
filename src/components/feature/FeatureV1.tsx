import Union from "/assets/images/Union.svg"
import FeatureV1Data from "../../jsonData/feature/FeatureV1Data.json"
import SingleFeatureV1 from "./SingleFeatureV1";

const FeatureV1 = () => {
    return (
        <>
            <div className="feature-sec" id="projects">
                <div className="custom-container">
                    <div className="section-header section-header2">
                        <span className="section-subtitle">
                            <img src={Union} alt="icon" />
                            Our Campaigns
                        </span>
                        <h2 className="section-title section-title2">
                            Featured <span>Case Studies</span>
                        </h2>
                        <p className="section-desc">
                            Take a look at our standout campaigns that transformed clicks into customers and ideas into measurable growth. <br />
                            Each project highlights our data-driven strategies, creative execution, and results that speak for themselves.
                        </p>

                    </div>
                    <div className="feature-project-lists">
                        {FeatureV1Data.map(feature =>
                            <SingleFeatureV1 feature={feature} key={feature.id} />
                        )}
                    </div>
                    {/* <div className="feature-more-btn-wrap">
                        <Link to="/projects" className="theme-btn">
                            View More
                        </Link>
                    </div> */}
                </div>
            </div>
        </>
    );
};

export default FeatureV1;