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
          populate: ["image"],
          fields: ["title", "shortDesc", "quantity"],
        },
      }
    );

    if (!response.data) {
      throw new Error("No campaigns found");
    }

    console.log("Raw Data: ", response.data);

    return response.data.map(({ title, shortDesc, quantity, image }) => ({
      title,
      shortDesc,
      quantity,
      image,
    }));
  } catch (error) {
    console.error("Error fetching campaigns:", error);
    return [];
  }
};

export const getCampaignByTitle = async (
  encodedTitle: string
): Promise<Campaign> => {
  try {
    const decodedTitle = decodeURIComponent(encodedTitle); // Decode the URL-encoded title

    //strapi sdk always returns an array, we cant just promise a Campaign instead of Campaign[]
    const response = await strapi.request<{ data: Campaign[] }>(
      "get",
      "/campaigns",
      {
        params: {
          populate: {
            image: {
              fields: ["formats"],
            },
          },
          fields: ["title", "quantity", "longDesc"],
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
    console.log("Raw Data: ", response.data);

    return response.data[0];
  } catch (error) {
    console.error("Error fetching campaign:", error);
    throw error;
  }
};
