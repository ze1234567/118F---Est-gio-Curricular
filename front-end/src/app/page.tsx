"use client";

import { useEffect, useState } from "react";
import { Campaign } from "@/domain/types";
import { getCampaigns } from "@/domain/api";
import MainPage from "../components/mainPage";
import { Button } from "@/components/ui/button";
import CampaignCard from "@/components/CampaignCard";
import { getMockCampaigns } from "@/components/mockdata";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState<boolean>(true); // Force loading true for test
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);

  useEffect(() => {
    const fetchCampaigns = async () => {
      setLoading(true);

      // Add a 1-second delay to see the skeleton loaders
      await new Promise((resolve) => setTimeout(resolve, 2000));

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

  const getImageAlignmentClass = (index: number) => {
    return index % 2 === 0 ? "flex-row-reverse" : "flex-row";
  };

  const SnakeLine = ({ campaignCount }: { campaignCount: number }) => {
    if (campaignCount < 4) return null;

    const cardSpacing = 277; // Size of the card + spacing
    const svgHeight = (campaignCount + 1) * cardSpacing; // Height grows as campaigns load
    const rightX = 64;
    const leftX = 30;

    let pathData = `M ${rightX} 0`;

    for (let i = 0; i < campaignCount - 1; i++) {
      const isEven = i % 2 === 0;
      const startX = isEven ? rightX : leftX;
      const startY = i * cardSpacing;

      const endX = isEven ? leftX : rightX;
      const endY = (i + 1) * cardSpacing;

      pathData += ` L ${startX} ${startY + cardSpacing * 0.6}`; // *0.6 will put the vertical line aligned with the Image
      pathData += ` L ${endX} ${endY}`;
    }

    // Draw last segment for segment conclusion
    pathData += ` L ${leftX} ${campaignCount * cardSpacing}`;
    pathData += ` L ${rightX} ${campaignCount * cardSpacing}`;

    return (
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="w-full"
          height={svgHeight}
          viewBox={`0 0 100 ${svgHeight}`}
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
    <div style={{ position: "relative" }}>
      {/* <div
        style={{
          position: "absolute",
          top: "64px", // Adjust based on your header height
          right: 0, // flush with the right edge of the div
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <svg height="100%" width="12" style={{ display: "block" }}>
          <circle cx="12" cy="6" r="5" fill="#E0E2E6" />
          <line
            x1="12"
            x2="12"
            y1="6"
            y2="100%"
            stroke="#E0E2E6"
            strokeWidth="2"
          />
        </svg>
      </div> */}

      <MainPage />
      <div className="mt-32">
        {loading && campaigns.length === 0 ? (
          <div className="flex flex-col w-full space-y-10">
            <div
              className="flex flex-col"
              style={{ alignItems: "flex-end", marginRight: "78px" }}
            >
              <div>
                <div>
                  <Skeleton className="h-42 w-74" />
                </div>
                <div className="mt-[20px]">
                  <Skeleton className="h-[21px] w-70" />
                </div>
                <div className="mt-1">
                  <Skeleton className="h-[15px] w-50" />
                </div>
              </div>
            </div>

            <div>
              <div>
                <Skeleton className="h-42 w-74" />
              </div>
              <div className="mt-[20px]">
                <Skeleton className="h-[21px] w-70" />
              </div>
              <div className="mt-1">
                <Skeleton className="h-[15px] w-50" />
              </div>
            </div>

            <div
              className="flex flex-col"
              style={{ alignItems: "flex-end", marginRight: "78px" }}
            >
            <div>
              <div>
                <Skeleton className="h-42 w-74" />
              </div>
              <div className="mt-[20px]">
                <Skeleton className="h-[21px] w-70" />
              </div>
              <div className="mt-1">
                <Skeleton className="h-[15px] w-50" />
              </div>
            </div>
            </div>

            <div>
              <div>
                <Skeleton className="h-42 w-74" />
              </div>
              <div className="mt-[20px]">
                <Skeleton className="h-[21px] w-70" />
              </div>
              <div className="mt-1">
                <Skeleton className="h-[15px] w-50" />
              </div>
            </div>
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
