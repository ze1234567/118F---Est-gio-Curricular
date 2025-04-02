"use client";

import { useEffect, useState, use } from "react";
import { Campaign } from "@/domain/types";
import Image from "next/image";
import Link from "next/link";
import { getCampaignByTitle } from "@/domain/api";
import { convertMarkdownToHtml } from "@/utils/markdown";

// Campaign detail page component that receives the URL parameter
export default function CampaignPage({
  params, // Next.js provides URL parameters through params
}: {
  params: Promise<{ campaigntitle: string }>;
}) {
  const resolvedParams = use(params);
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  //const [htmlContent, setHtmlContent] = useState<string>("");

  // Effect to fetch campaign data when component mounts or URL changes
  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const campaignData = await getCampaignByTitle(
          resolvedParams.campaigntitle
        );
        setCampaign(campaignData);

        /* Convert markdown to HTML if longDesc exists
        if (campaignData.longDesc) {
          const html = await convertMarkdownToHtml(campaignData.longDesc);
          setHtmlContent(html);
        }*/
      } catch (error) {
        console.error("Error fetching campaign:", error);
        setCampaign(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaign();
  }, [resolvedParams.campaigntitle]);

  if (loading) return <p>Loading campaign details...</p>;
  if (!campaign) return <p>Campaign not found</p>;

  // Render campaign details
  return (
    <div className="p-6">
      {/* Back navigation link */}
      <Link
        href="/"
        className="text-blue-500 hover:underline mb-4 inline-block"
      >
        ← Back to Campaigns
      </Link>

      {/* Campaign detail container */}
      <div className="max-w-2xl mx-auto mt-8">
        {/* Campaign title and date */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold">{campaign.title}</h1>
          <p className="text-gray-500 mt-2">
            Published: {new Date(campaign.publishedAt).toLocaleDateString()}
          </p>
        </div>

        {/* Campaign image - only shown if exists */}
        {campaign.image && (
          <Image
            src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${campaign.image.url}`}
            alt={campaign.title}
            width={400}
            height={300}
            priority={true}
            className="w-full h-auto object-cover rounded-lg mb-6"
          />
        )}

        {/* Campaign details section */}
        <div className="space-y-4">
          <p className="text-xl">{campaign.shortDesc}</p>
          <p className="text-gray-700">{campaign.longDesc}</p>
          <p className="font-semibold">Quantity: {campaign.quantity}</p>
        </div>
      </div>
    </div>
  );
}
