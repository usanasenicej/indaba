import React from 'react';
import Header from './Header';
import Vision from './Vision';
import FocusAreaCard from './FocusAreaCard';
import TestimonialCarousel from './TestimonialCarousel';
import './AttendFullComponents.css';

function AttendFullComponents() {
  return (
    <div>
      <Header />
      <Vision />
      <div className="focus-area-container">
        <FocusAreaCard
          title="Sustainable Mining"
          subtitle="Environmental Focus"
          description="Promoting eco-friendly mining practices for a better future."
          bgColor="green"
          textColor="dark-green"
          imageSrc="../../assets/sustainability.png"
        />

        <FocusAreaCard
          title="Community Empowerment"
          subtitle="Inclusive Growth"
          description="Creating opportunities for local communities through education and jobs."
          bgColor="yellow"
          textColor="dark-yellow"
          imageSrc="../../assets/communitites.png"
        />

        <FocusAreaCard
          title="Innovation & Technology"
          subtitle="Smart Solutions"
          description="Harnessing AI and automation to improve efficiency and safety."
          bgColor="blue"
          textColor="dark-blue"
          imageSrc="../../assets/technology.png"
        />
      </div>
      <TestimonialCarousel />
    </div>
  );
}

export default AttendFullComponents;
