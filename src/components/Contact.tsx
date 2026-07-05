import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="mailto:k.jain1433@gmail.com"
                data-cursor="disable"
              >
                k.jain1433@gmail.com
              </a>
            </p>
            <p>
              <a
                href="https://www.linkedin.com/in/kratika-jain-63a320293"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — kratika-jain-63a320293
              </a>
            </p>
            <h4>Education</h4>
            <p>
              B.Tech Business Systems, Vellore Institute of Technology — 2023–2027
              (CGPA 8.86)
            </p>
            <p>
              CBSE XII, Kunwar&apos;s Global School, Lucknow — 93.6%
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/kratikajain143"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/kratika-jain-63a320293"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="mailto:k.jain1433@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
            <a
              href="tel:+919198191011"
              data-cursor="disable"
              className="contact-social"
            >
              +91 9198191011 <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Kratika Jain</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
