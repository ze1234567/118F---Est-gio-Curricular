"use client";

import { useEffect, useState } from "react";
import { Campaign } from "@/domain/types";
import Image from "next/image";
import { getCampaigns } from "@/domain/api";
import Link from "next/link";
import { getThumbnailUrl } from "@/utils/imageUtils";
import Slogan from "../components/slogan";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState<boolean>(true); // Used to know when to show the skeleton loader
  const [currentPage, setCurrentPage] = useState<number>(1); // Current page
  const [hasMore, setHasMore] = useState<boolean>(true); // Indicates whether there are more campaigns to fetch

  useEffect(() => {
    const fetchCampaigns = async () => {
      setLoading(true); // Set loading to true before starting the fetch
      try {
        const campaignsData = await getCampaigns(currentPage);

        // Append new campaigns to the existing list
        setCampaigns((prevCampaigns) => {
          // Create a Set of existing campaign IDs for quick lookup
          const existingIds = new Set(
            prevCampaigns.map((campaign) => campaign.id)
          );

          // Filter out campaigns that already exist in the state
          const newCampaigns = campaignsData.filter(
            (campaign) => !existingIds.has(campaign.id)
          );

          // Append only the unique campaigns
          return [...prevCampaigns, ...newCampaigns];
        });

        // Check if there are more campaigns in the next page
        const nextPageData = await getCampaigns(currentPage + 1);
        if (nextPageData.length === 0) {
          setHasMore(false); // No more campaigns to fetch
        }
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      } finally {
        setLoading(false); // Set loading to false after the fetch is complete
      }
    };

    fetchCampaigns();
  }, [currentPage]);

  const loadMoreCampaigns = () => {
    setCurrentPage((prevPage) => prevPage + 1); // Increment the current page
  };

  useEffect(() => {
    console.log("Campaigns:", campaigns);
  }, [campaigns]);

  return (
    <div>
      <div>
        <Slogan />
        <div className="flex justify-center items-center min-h-screen">
          {loading && campaigns.length === 0 ? (
            <p>Loading campaigns...</p>
          ) : (
            <div className="max-w-2xl w-full bg-white p-6 rounded-lg">
              <ul>
                {/* Map over the campaigns array and display each campaign */}
                {campaigns.map((campaign, index) => (
                  <li key={campaign.title} className="mb-4">
                    <Link
                      href={`/campaign/${campaign.title}`}
                      className="block p-4 border rounded-lg"
                    >
                      <h2>Title: {campaign.title}</h2>
                      <p>Short Description: {campaign.shortDesc}</p>
                      <p>Quantity: {campaign.quantity}</p>
                      <p>
                        PublishedAt:{" "}
                        {new Date(campaign.publishedAt).toLocaleDateString()}
                      </p>
                      <Image
                        src={
                          process.env.NEXT_PUBLIC_STRAPI_URL +
                          getThumbnailUrl(campaign.image.url)
                        }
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
              {hasMore && (
                <Button onClick={loadMoreCampaigns} variant={"white"}>
                  And more
                </Button>
              )}
              <Image
                src="assets/rightFade.svg"
                alt="RF"
                width={100} // Specify the width
                height={50} // Specify the height
                style={{ width: "auto", height: "auto" }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
