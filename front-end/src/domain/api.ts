import { Campaign } from "@/domain/types";

export const getCampaigns = async (): Promise<Campaign[]> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL_INCLUDE_IMAGE}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch campaigns");
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching campaigns:", error);
    throw error;
  }
};