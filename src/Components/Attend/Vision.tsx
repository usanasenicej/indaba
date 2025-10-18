import React from 'react';
import './Vision.css'; // ✅ Add this import

const Vision: React.FC = () => {
  return (
    <section className="vision-section">
      <h2 className="vision-title">
        The Vision Behind Mining Indaba 2026
      </h2>

      <div className="vision-content">
        <div>
          <h3 className="vision-heading">
            “Stronger together: Progress through partnerships”
          </h3>
          <p className="vision-paragraph">
            The growth of mining in Africa, across the entire ecosystem, thrives on collaboration – where governments,
            businesses, investors, communities, and innovators must unite...
          </p>
          <p className="vision-paragraph">
            <strong>Our reality:</strong> as an industry we are <strong>Stronger together</strong>...
          </p>
          <p className="vision-paragraph">
            <strong>Our mission:</strong> to achieve the greatest <strong>progress through partnerships</strong>...
          </p>

          <div className="vision-buttons">
            <button className="exhibit-btn">EXHIBIT OR SPONSOR</button>
            <button className="register-btn">REGISTER INTEREST</button>
          </div>
        </div>

        <div>
          <iframe
            width="100%"
            height="315"
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="Mining Indaba Theme 2026"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Vision;
