"use client";

import { useEffect, useState } from "react";
import { Campaign } from "@/domain/types";
import { getCampaigns } from "@/domain/api";
import MainPage from "../components/mainPage";
import { Button } from "@/components/ui/button";
import CampaignCard from "@/components/CampaignCard";

const WINDOW_BREAKPOINT = 700;

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState<boolean>(true); // Used to know when to show the skeleton loader
  const [currentPage, setCurrentPage] = useState<number>(1); // Current page
  const [hasMore, setHasMore] = useState<boolean>(true); // Indicates whether there are more campaigns to fetch
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0
  );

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
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      {/* If the campaigns are loading, it should appear skeleton loader */}
      <div>
        <MainPage />
        <div>
          {loading && campaigns.length === 0 ? (
            <p>Loading campaigns...</p>
          ) : (
            <div>
              {campaigns.map((campaign, idx) => {
                let style = {};
                let cardClass = "flex";
                if (windowWidth < WINDOW_BREAKPOINT) {
                  // For small screens, center cards vertically
                  style = { marginLeft: "auto", marginRight: "auto" };
                  cardClass = "flex justify-center";
                } else {
                  if (idx % 4 === 0) style = { marginLeft: "63.7%" };
                  else if (idx % 4 === 1) style = { marginLeft: "13.3%" };
                  else if (idx % 4 === 2) style = { marginLeft: "69.1%" };
                  else if (idx % 4 === 3) style = { marginLeft: "6.1%" };
                }

                return (
                  <div key={campaign.title} className={cardClass} style={style}>
                    <CampaignCard campaign={campaign} />
                  </div>
                );
              })}
              {hasMore && (
                <Button onClick={loadMoreCampaigns} variant={"white"}>
                  And more
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
