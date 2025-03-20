"use client";

import { useEffect, useState } from "react";
import { Campaign } from "@/domain/types";
import Image from "next/image";
import { getCampaigns } from "@/domain/api";

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState<boolean>(true); // Used to know when to show the skeleton loader (TODO: Add skeleton loader)

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const campaignsData = await getCampaigns();
        setCampaigns(campaignsData);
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
          <h1 className="text-4xl font-bold mb-4">Campaigns:</h1>{" "}
          {/*Usar Tailwind (No inline styling)*/}
          <ul>
            {/* Map over the campaigns array and display each campaign */}
            {campaigns.map((campaign, index) => (
              <li key={index} className="mb-4">
                {" "}
                {/* Move key to parent element and add margin bottom */}
                <h2>Title: {campaign.title}</h2>
                <p>Short Description: {campaign.shortDesc}</p>
                <p>Quantity: {campaign.quantity}</p>
                {campaign.image ? (
                  <div>
                    <p>Image:</p>
                    <Image
                      src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${campaign.image.formats.thumbnail.url}`}
                      alt={campaign.title}
                      width={200}
                      height={200} //Usar Tailwind (No inline styling)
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
