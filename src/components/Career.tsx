import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Development</h4>
                <h5>Datacom · Forage Simulation</h5>
              </div>
              <h3>FEB 2026</h3>
            </div>
            <p>
              Completed a job simulation focused on how Datacom&apos;s software
              development team approaches their work. Reviewed a web application,
              planned future improvements, identified root causes of bugs, and
              implemented fixes to improve the application.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Core Member</h4>
                <h5>Centre for Social Entrepreneurship &amp; Development</h5>
              </div>
              <h3>2024–25</h3>
            </div>
            <p>
              Point of Contact for Startup Street 9.0. Marketed offline events,
              contributing to club visibility and member engagement across campus
              entrepreneurship initiatives.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech Business Systems</h4>
                <h5>Vellore Institute of Technology · CGPA 8.86</h5>
              </div>
              <h3>2023–27</h3>
            </div>
            <p>
              Pursuing B.Tech with Business Systems at VIT, Vellore. Key coursework
              includes Data Structures &amp; Algorithms, Artificial Intelligence,
              Database Management, Software Engineering, Data Science &amp;
              Statistical Modelling, and Computer Networks &amp; Security.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CBSE XII</h4>
                <h5>Kunwar&apos;s Global School, Lucknow · 93.6%</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Completed senior secondary education with distinction, building a
              strong foundation in mathematics and science before joining VIT.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
