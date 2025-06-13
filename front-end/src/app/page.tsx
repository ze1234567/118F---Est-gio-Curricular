"use client";

import { useEffect, useState } from "react";
import { Campaign } from "@/domain/types";
import { getCampaigns } from "@/domain/api";
import MainPage from "../components/mainPage";
import { Button } from "@/components/ui/button";
import CampaignCard from "@/components/CampaignCard";
import { getMockCampaigns } from "@/components/mockdata";

const WINDOW_BREAKPOINT = 700;

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0
  );

  useEffect(() => {
    const fetchCampaigns = async () => {
      setLoading(true);
      try {
        const campaignsData = await getMockCampaigns(currentPage);

        setCampaigns((prevCampaigns) => {
          const existingIds = new Set(
            prevCampaigns.map((campaign) => campaign.id)
          );

          const newCampaigns = campaignsData.filter(
            (campaign) => !existingIds.has(campaign.id)
          );

          return [...prevCampaigns, ...newCampaigns];
        });

        const nextPageData = await getCampaigns(currentPage + 1);
        if (nextPageData.length === 0) {
          setHasMore(false);
        }
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, [currentPage]);

  const loadMoreCampaigns = () => {
    setCurrentPage((prevPage) => prevPage + 1);
  };

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getImageAlignmentClass = (index: number) => {
    return index % 2 === 0 ? "flex-row-reverse" : "flex-row";
  };
  const SnakeLine = ({ campaignCount }: { campaignCount: number }) => {
    if (campaignCount < 2) return null;

    let pathData = "";
    const cardSpacing = 220;

    for (let i = 0; i < campaignCount - 1; i++) {
      const isEven = i % 2 === 0;
      const startX = isEven ? 70 : 25;
      const endX = isEven ? 20 : 75;
      const startY = i * cardSpacing + 100;
      const endY = (i + 1) * cardSpacing + 100;

      if (i === 0) {
        pathData += `M ${startX} ${startY}`;
      }

      // Draw straight line to middle point
      const midY = startY + (endY - startY) / 2;
      pathData += ` L ${startX} ${midY}`;
      // Draw straight line to horizontal middle
      pathData += ` L ${(startX + endX) / 2} ${midY}`;
      // Draw straight line to end X position
      pathData += ` L ${endX} ${midY}`;
      // Draw straight line to end point
      pathData += ` L ${endX} ${endY}`;
    }

    return (
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="w-full h-full"
          viewBox={`0 0 100 ${campaignCount * cardSpacing + 50}`}
          preserveAspectRatio="none"
        >
          <path
            d={pathData}
            fill="none"
            stroke="#d1d5db"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    );
  };

  return (
    <div>
      <MainPage />
      <div className="mt-32">
        {loading && campaigns.length === 0 ? (
          <div className="flex justify-center py-8">
            <p className="text-lg text-gray-600">Loading campaigns...</p>
          </div>
        ) : (
          <div className="space-y-0 mx-auto relative">
            <SnakeLine campaignCount={campaigns.length} />
            {campaigns.map((campaign, idx) => (
              <div key={campaign.title}>
                <div
                  className={`w-full flex ${getImageAlignmentClass(
                    idx
                  )} mb-6 z-[99999999999]`}
                >
                  <CampaignCard campaign={campaign} />
                </div>
              </div>
            ))}
            {hasMore && (
              <div className="flex justify-center py-6">
                <Button onClick={loadMoreCampaigns} variant={"white"}>
                  And more
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
