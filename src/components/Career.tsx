import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> training
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Applications (BCA)</h4>
                <h5>TIMT Yamunanagar</h5>
              </div>
              <h3>2019 – 2022</h3>
            </div>
            <p>
              Completed a Bachelor's degree in Computer Applications with a focus
              on programming fundamentals, databases, and web development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Master of Computer Applications (MCA)</h4>
                <h5>Chandigarh University</h5>
              </div>
              <h3>2024 – 2026</h3>
            </div>
            <p>
              Pursuing a Master's degree in Computer Applications, strengthening
              skills in software development, data structures, and modern web
              technologies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Python & Web Development Training</h4>
                <h5>Tutedude & TIMT Yamunanagar</h5>
              </div>
              <h3>Python &amp; Web Dev</h3>
            </div>
            <p>
              Earned a Python certificate from Tutedude and completed a 45-day
              web development training focused on HTML, CSS, JavaScript, and
              building responsive web pages.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
