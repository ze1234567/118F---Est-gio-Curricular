"use client";

import { useEffect, useState } from "react";
import { Campaign } from "@/app/campaign";

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState<boolean>(true); // Used to know when to show the skeleton loader (TODO: Add skeleton loader)

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL_INCLUDE_IMAGE}`);
        if (!response.ok) {
          throw new Error("Failed to fetch campaigns");
        }
        const data = await response.json();
        console.log("Fetched campaigns:", data); // Log the fetched campaigns to the browser console
        setCampaigns(data.data);
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  return (
    <div>
      {/* Show a loading message while data is being fetched */}
      {loading ? (
        <p>Loading campaigns...</p>
      ) : (
        <div>
          <h1>Campaigns</h1>
          <ul>
            {/* Map over the campaigns array and display each campaign */}
            {campaigns.map((campaign, index) => (
              <li key={index}>
                <h2>Title: {campaign.title}</h2>
                <p>Short Description: {campaign.shortDesc}</p>
                <p>Long Description: {campaign.longDesc}</p>
                <p>Quantity: {campaign.quantity}</p>
                {campaign.image ? (
                  <div>
                    <p>Image:</p>
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_URL_INCLUDE_IMAGE}${campaign.image}`}
                      alt={campaign.title}
                      style={{ width: "200px" }}
                    />
                  </div>
                ) : (
                  <p>Image: No image available</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
