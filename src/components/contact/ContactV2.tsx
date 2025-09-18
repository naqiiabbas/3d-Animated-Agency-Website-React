import btnArrow from "/assets/images/btn-arrow.svg";
import { useState } from "react";
import { toast } from "react-toastify";

const ContactV2 = () => {

    const handleForm = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        event.currentTarget.reset();
        toast.success("Thanks For Your Message");
    }

    // Budget Range Control

    const [budgetValue, setBudgetValue] = useState(300);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setBudgetValue(Number(event.target.value));
    };

    return (
        <>
            <div className="contact-sec-2">
  <div className="custom-container">
    <form id="contactForm" className="contact-form" onSubmit={handleForm}>
      <input type="hidden" name="access_key" />
      <input type="hidden" name="from_name" />
      <input type="hidden" name="subject" />

      <div className="col-2">
        <div className="input-group">
          <label htmlFor="first_name">First Name:</label>
          <input type="text" name="first_name" id="first_name" placeholder="John" autoComplete="off" required />
        </div>
        <div className="input-group">
          <label htmlFor="last_name">Last Name:</label>
          <input type="text" name="last_name" id="last_name" placeholder="Carter" autoComplete="off" required />
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" placeholder="Johncarter@gmail.com" autoComplete="off" required />
      </div>

      <div className="input-group">
        <label htmlFor="business_type">What type of business do you run?</label>
        <div className="radio-btns">
          <div className="radio-btn">
            <input type="radio" id="ecommerce" name="business_type" defaultValue="E-commerce" defaultChecked />
            <label htmlFor="ecommerce">E-commerce</label>
          </div>
          <div className="radio-btn">
            <input type="radio" id="agency" name="business_type" defaultValue="Agency" />
            <label htmlFor="agency">Agency</label>
          </div>
          <div className="radio-btn">
            <input type="radio" id="startup" name="business_type" defaultValue="Startup" />
            <label htmlFor="startup">Startup</label>
          </div>
          <div className="radio-btn">
            <input type="radio" id="local-business" name="business_type" defaultValue="Local Business" />
            <label htmlFor="local-business">Local Business</label>
          </div>
          <div className="radio-btn">
            <input type="radio" id="other" name="business_type" defaultValue="Other" />
            <label htmlFor="other">Other</label>
          </div>
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="services">Which services do you need?</label>
        <div className="checkbox-btns">
          <div className="checkbox-btn">
            <input type="checkbox" name="service_type" id="google_ads" defaultValue="Google Ads" />
            <span className="checkbox-marker"><i className="las la-check" /></span>
            <span className="checkbox-label">Google Ads</span>
          </div>
          <div className="checkbox-btn">
            <input type="checkbox" name="service_type" id="meta_ads" defaultValue="Meta Ads" />
            <span className="checkbox-marker"><i className="las la-check" /></span>
            <span className="checkbox-label">Meta Ads</span>
          </div>
          <div className="checkbox-btn">
            <input type="checkbox" name="service_type" id="seo" defaultValue="SEO" />
            <span className="checkbox-marker"><i className="las la-check" /></span>
            <span className="checkbox-label">SEO</span>
          </div>
          <div className="checkbox-btn">
            <input type="checkbox" name="service_type" id="email_marketing" defaultValue="Email Marketing" />
            <span className="checkbox-marker"><i className="las la-check" /></span>
            <span className="checkbox-label">Email Marketing</span>
          </div>
          <div className="checkbox-btn">
            <input type="checkbox" name="service_type" id="consulting" defaultValue="Consulting" />
            <span className="checkbox-marker"><i className="las la-check" /></span>
            <span className="checkbox-label">Consulting</span>
          </div>
          <div className="checkbox-btn">
            <input type="checkbox" name="service_type" id="other-service" defaultValue="Other" />
            <span className="checkbox-marker"><i className="las la-check" /></span>
            <span className="checkbox-label">Other</span>
          </div>
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="pi_input">Monthly Marketing Budget:</label>
        <div className="input-group-budget">
          <input id="pi_input" type="range" name="budget" min={10000} max={1000000} step={500} value={budgetValue} onChange={handleInputChange} />
          <div className="budget-values d-flex align-items-center justify-content-between w-full">
            <div className="left-value">$100,000</div>
            <div className="right-value">$<span id="budget-value">{budgetValue}</span></div>
          </div>
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="message">Message:</label>
        <textarea name="message" id="message" required defaultValue={""} />
      </div>

      <div className="input-group">
        <div className="single-checkbox checkbox-btn">
          <input type="checkbox" name="terms_condition" id="condition" />
          <span className="checkbox-marker"><i className="las la-check" /></span>
          <span className="checkbox-label">I agree to Adexperto’s terms and conditions</span>
        </div>
      </div>

      <div className="input-group">
        <button type="submit" className="theme-btn">
          Get Started
          <img src={btnArrow} alt="icon" />
        </button>
      </div>

      <div id="result" />
    </form>
  </div>
</div>

        </>
    );
};

export default ContactV2;