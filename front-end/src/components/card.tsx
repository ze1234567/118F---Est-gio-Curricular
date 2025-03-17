import React from "react";
interface CardProps {
  name: string;
  description: string;
}

export const mockedCampaigns = [
  { name: "Campaign 1", description: "Description for Campaign 1" },
  { name: "Campaign 2", description: "Description for Campaign 2" },
  { name: "Campaign 3", description: "Description for Campaign 3" },
  { name: "Campaign 4", description: "Description for Campaign 4" },
  { name: "Campaign 5", description: "Description for Campaign 5" },
  { name: "Campaign 6", description: "Description for Campaign 6" },
  { name: "Campaign 7", description: "Description for Campaign 7" },
  { name: "Campaign 8", description: "Description for Campaign 8" },
  { name: "Campaign 9", description: "Description for Campaign 9" },
  { name: "Campaign 10", description: "Description for Campaign 10" },
];

const Card: React.FC<CardProps> = ({ name, description }) => {
  return (
    <div className="card">
      <h2 className="card-name">{name}</h2>
      <p className="card-description">{description}</p>
    </div>
  );
};

export default Card;
