"use client";

import { useEffect, useState, use } from "react";
import { Campaign } from "@/domain/types";
import Image from "next/image";
import Link from "next/link";
import { getCampaignByTitle } from "@/domain/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

export default function CampaignPage({
  params,
}: {
  params: Promise<{ campaigntitle: string }>;
}) {
  const resolvedParams = use(params);
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const campaignData = await getCampaignByTitle(
          resolvedParams.campaigntitle
        );
        setCampaign(campaignData);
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
          <h2 className="font-semibold text-lg">Long Description:</h2>
          {/* Render long description as Markdown */}
          {campaign.longDesc ? (
            <div className="prose prose-lg max-w-none prose-headings:text-text-primary prose-headings:font-normal prose-p:text-text-secondary prose-p:text-base prose-a:text-gold-dark prose-a:no-underline hover:prose-a:underline prose-strong:text-gold-dark prose-strong:font-normal prose-li:text-text-secondary prose-li:marker:text-gold">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
                components={{
                  h1: ({ node, ...props }) => (
                    <h1 className="text-3xl font-normal" {...props} />
                  ),
                  h2: ({ node, ...props }) => (
                    <h2 className="text-2xl font-normal" {...props} />
                  ),
                  h3: ({ node, ...props }) => (
                    <h3 className="text-xl font-normal" {...props} />
                  ),
                  ul: ({ node, ...props }) => (
                    <ul
                      className="list-disc pl-5 my-3 space-y-2 text text-yellow-500 rounded-md background-gray-100"
                      {...props}
                    />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol
                      className="list-decimal pl-5 my-3 space-y-2"
                      {...props}
                    />
                  ),
                  li: ({ node, ...props }) => (
                    <li className="mb-1" {...props} />
                  ),
                  p: ({ node, ...props }) => (
                    <p className="mb-4 text-text-secondary" {...props} />
                  ),
                  a: ({ node, ...props }) => (
                    <a
                      className="text-gold-dark hover:underline hover:text-blue-200"
                      {...props}
                    />
                  ),
                  td: ({ node, ...props }) => (
                    <td className="border px-4 py-2" {...props} />
                  ),
                  th: ({ node, ...props }) => (
                    <th className="border px-4 py-2" {...props} />
                  ),
                  table: ({ node, ...props }) => (
                    <table
                      className="border-collapse border border-gray-300 w-full"
                      {...props}
                    />
                  ),
                }}
              >
                {campaign.longDesc}
              </ReactMarkdown>
            </div>
          ) : (
            <p>No description available.</p>
          )}
          <p className="font-semibold">Quantity: {campaign.quantity}</p>
        </div>
      </div>
    </div>
  );
}
