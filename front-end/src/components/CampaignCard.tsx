import Link from "next/link";
import Image from "next/image";
import { Campaign } from "@/domain/types";
import { getThumbnailUrl } from "@/utils/imageUtils";

interface CampaignCardProps {
  campaign: Campaign;
}

export default function CampaignCard({ campaign }: CampaignCardProps) {
  return (
    <div className="w-[374.04px] h-[253px] overflow-hidden">
      <Link
        href={`/campaign/${campaign.title}`}
        className="block rounded-lg"
      >
        <div
          className="w-[296px] h-[167px] rounded-lg overflow-hidden"
          style={{
            boxShadow: "0px 13px 5.2px -9px rgba(0,0,0,0.1)",
          }}
        >
          <Image
            src={
              process.env.NEXT_PUBLIC_STRAPI_URL +
              getThumbnailUrl(campaign.image.url)
            }
            alt={campaign.title}
            width={296}
            height={167}
            className="object-cover rounded-lg w-[296px] h-[167px] border"
            style={{ borderColor: "#FFEBC1A3" }}
          />
        </div>
        <div className="flex flex-row mt-5 m space-x-1">
          <div className="">
            <p
              className="text-[#CCCCCC] text-[14px]"
              style={{ fontFamily: "Aenik Pro Trial, sans-serif" }}
            >
              {campaign.quantity}
            </p>
          </div>
          <div>
            <p
              className="text-[14px]"
              style={{ fontFamily: "Aenik Pro Trial, sans-serif" }}
            >
              {campaign.title}
            </p>
          </div>
          <div className="px-[6]">
            <Image
              src="/assets/threeDotsGPT.svg"
              alt="RF"
              width={2}
              height={10}
            />
          </div>
          <div>
            <p
              className="text-[14px]"
              style={{ fontFamily: "Aenik Pro Trial, sans-serif" }}
            >
              {new Date(campaign.publishedAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div>
          <p
            className="text-[12px] text-[#838383] leading-tight"
            style={{ fontFamily: "Aenik Pro Trial, sans-serif" }}
          >
            {campaign.shortDesc}
          </p>
        </div>
      </Link>
    </div>
  );
}
