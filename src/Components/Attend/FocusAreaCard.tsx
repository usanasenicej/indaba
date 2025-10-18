import React from 'react';
import './FocusAreaCard.css';

type FocusAreaCardProps = {
  title: string;
  subtitle: string;
  description: string;
  bgColor: string;       // use inline style or map this to a class if needed
  textColor?: string;    // same as above
  imageSrc?: string;
};

const FocusAreaCard = ({
  title,
  subtitle,
  description,
  bgColor,
  textColor = 'black',
  imageSrc,
}: FocusAreaCardProps) => {
  return (
    <div
      className="focus-card"
      style={{
        backgroundColor: bgColor,
        color: textColor,
      }}
    >
      {imageSrc && (
        <img src={imageSrc} alt={title} className="focus-card-image" />
      )}
      <div>
        <h3 className="focus-card-title">{title}</h3>
        <h4 className="focus-card-subtitle">{subtitle}</h4>
        <p className="focus-card-description">{description}</p>
      </div>
      <button className="focus-card-button">FIND OUT MORE</button>
    </div>
  );
};

export default FocusAreaCard;
