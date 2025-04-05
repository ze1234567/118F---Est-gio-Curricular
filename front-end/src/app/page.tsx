"use client";

import { useEffect, useState } from "react";
import { Campaign } from "@/domain/types";
import Image from "next/image";
import { getCampaigns } from "@/domain/api";
import Link from "next/link";
import { getThumbnailUrl } from "@/utils/imageUtils";

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState<boolean>(true); // Used to know when to show the skeleton loader

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const campaignsData = await getCampaigns();
        setCampaigns(campaignsData);

        campaignsData.forEach((element) => {
          console.log(
            "Thumbnail url: ",
            getThumbnailUrl(element.image?.url ?? "")
          );
        });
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
      {loading ? (
        <p>Loading campaigns...</p>
      ) : (
        <div>
          {/*Usar Tailwind (No inline styling)*/}
          <h1 className="text-4xl font-bold mb-4">Campaigns: </h1>
          <ul>
            {/* Map over the campaigns array and display each campaign */}
            {campaigns.map((campaign, index) => (
              <li key={index} className="mb-4">
                <Link
                  href={`/campaign/${campaign.title}`}
                  className="block p-4 border rounded-lg hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <h2>Title: {campaign.title}</h2>
                  <p>Short Description: {campaign.shortDesc}</p>
                  <p>Quantity: {campaign.quantity}</p>
                  <p>
                    PublishedAt:{" "}
                    {new Date(campaign.publishedAt).toLocaleDateString()}
                  </p>
                    <Image
                      src={process.env.NEXT_PUBLIC_STRAPI_URL + getThumbnailUrl(campaign.image.url)}
                      alt={campaign.title}
                      width={400}
                      height={300}
                      priority={index < 4}
                      className="w-64 h-48 object-cover rounded-lg mt-2"
                    />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
