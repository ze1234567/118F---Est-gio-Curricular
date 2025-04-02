import { GalleryThumbnails } from "lucide-react";
import { Campaign } from "./types";
import Strapi from "strapi-sdk-js";

// Initialize Strapi with the base URL
const strapi = new Strapi({
  url: process.env.NEXT_PUBLIC_STRAPI_URL,
  prefix: "/api",
});

export const getCampaigns = async (): Promise<Campaign[]> => {
  try {
    const response = await strapi.request<{ data: Campaign[] }>(
      "get",
      "/campaigns",
      {
        params: {
          populate: {
            image: {
              fields: ["formats"]
            }
          },
          fields: ["title", "shortDesc", "quantity", "publishedAt"]
        }
      }
    );

    if (!response.data) {
      throw new Error("No campaigns found");
    }

    const campaigns = response.data.map((campaign) => ({
      ...campaign,
      image: {
        formats: {
          thumbnail: campaign.image?.formats?.thumbnail || undefined,
        },
      },
    }));

    console.log("Processed Data: ", campaigns); // test
    return campaigns;
  } catch (error) {
    console.error("Error fetching campaigns:", error);
    return [];
  }
};

export const getCampaignByTitle = async (
  encodedTitle: string
): Promise<Campaign> => {
  try {
    const decodedTitle = decodeURIComponent(encodedTitle);

    const response = await strapi.request<{ data: Campaign[] }>(
      "get",
      "/campaigns",
      {
        params: {
          populate: {
            image: {
              fields: ["url"],
            },
          },
          fields: ["title", "quantity", "longDesc", "publishedAt"],
          filters: {
            title: {
              $eq: decodedTitle,
            },
          },
        },
      }
    );

    if (response.data.length === 0) {
      throw new Error(`No campaign found with title: ${decodedTitle}`);
    }
    console.log("Raw Data: ", response.data); //test

    return response.data[0];
  } catch (error) {
    console.error("Error fetching campaign:", error);
    throw error;
  }
};
