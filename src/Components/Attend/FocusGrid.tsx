import React from 'react';
import FocusAreaCard from './FocusAreaCard';
import './FocusGrid.css';
const focusAreas = [
  {
    title: "Communities and Indigenous People",
    subtitle: "Working together",
    description:
      "Mining Indaba prioritises partnerships between communities, mining companies and governments to ensure equitable growth and long-term prosperity.",
    bgColor: "#D1B45F",
    imageSrc: "/images/indigenous.png",
  },
  {
    title: "Critical Minerals",
    subtitle: "Strategic value – the African narrative",
    description:
      "An understanding of Africa’s strategically valuable resources in cohesive partnerships can unlock their full potential.",
    bgColor: "#C6C1CA",
    imageSrc: "/images/critical.png",
  },
  {
    title: "Disruptive Technologies",
    subtitle: "Breaking technology boundaries",
    description:
      "To stay competitive, the mining industry must evolve rapidly, leveraging advanced solutions and partnerships to optimise operations, enhance safety, and minimise waste.",
    bgColor: "#81A9C3",
    imageSrc: "/images/disruptive.png",
  },
  {
    title: "Downstream Buyers",
    subtitle: "Industries converging",
    description:
      "By aligning mining companies with downstream buyers, Africa can quickly grow its mining project potential, refine its local beneficiation strategies and strengthen economic resilience.",
    bgColor: "#14213D",
    textColor: "white",
    imageSrc: "/images/downstream.png",
  },
  {
    title: "Governance, Regulation and Policy",
    subtitle: "Shared vision, shared goals",
    description:
      "By fostering both intra-African and global collaboration, Mining Indaba can support Africa’s position itself as a mining powerhouse, to unlock economic wealth.",
    bgColor: "white",
  },
  {
    title: "Infrastructure and Industrialisation",
    subtitle: "Strengthening the pillars of progress",
    description:
      "Mining Indaba explores how strengthening infrastructure will transform Africa from a raw-material exporter into a hub of innovative manufacturing.",
    bgColor: "white",
  },
  {
    title: "Investment",
    subtitle: "Partnering for profit",
    description:
      "Strengthening partnerships between governments, investors, and mining businesses will attract investment, accelerate development, and improve efficiency – driving sustainable and profitable growth.",
    bgColor: "#C6C1CA",
    imageSrc: "/images/investment.png",
  },
  {
    title: "Just Energy Transition",
    subtitle: "Striking geopolitical balance in the green resource era",
    description:
      "Mining Indaba demonstrates that balancing economic growth with global demand, fair trade, sustainable extraction, and strategic partnerships are crucial in securing Africa’s leadership in the just energy transition.",
    bgColor: "white",
  },
  {
    title: "Leadership",
    subtitle: "The power of positive disruptors",
    description:
      "As the sector navigates sustainability demands and technological shifts, visionary leaders play a key role in shaping its future. Mining Indaba provides a platform for these trailblazers.",
    bgColor: "white",
  },
];
const FocusGrid = () => {
  return (
    <div className="focus-grid">
      {focusAreas.map((area, index) => (
        <FocusAreaCard key={index} {...area} />
      ))}
    </div>
  );
};
export default FocusGrid;
