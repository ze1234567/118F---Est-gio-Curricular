import { Campaign } from "@/domain/types";

export const mockCampaigns: Campaign[] = [
  {
    id: "1",
    title: "Save the Ocean Wildlife",
    quantity: 1250,
    shortDesc: "Help protect marine life from plastic pollution",
    longDesc:
      "Join our mission to save ocean wildlife by reducing plastic waste and creating safer habitats for marine animals. Every donation helps fund cleanup efforts, research, and education programs that make a real difference in preserving our oceans for future generations.",
    image: {
      url: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=300&fit=crop",
    },
    publishedAt: "2024-12-15T10:30:00Z",
  },
  {
    id: "2",
    title: "Build Schools in Rural Areas",
    quantity: 850,
    shortDesc: "Education for children in underserved communities",
    longDesc:
      "Support our initiative to build modern schools and provide quality education to children in rural areas. Your contribution will help construct classrooms, provide learning materials, and train local teachers to ensure sustainable educational development.",
    image: {
      url: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=300&fit=crop",
    },
    publishedAt: "2024-12-10T14:20:00Z",
  },
  {
    id: "3",
    title: "Emergency Disaster Relief Fund",
    quantity: 2100,
    shortDesc: "Immediate aid for natural disaster victims",
    longDesc:
      "When disaster strikes, every minute counts. Our emergency relief fund provides immediate assistance including food, water, medical supplies, and temporary shelter to families affected by natural disasters. Help us be ready to respond when communities need us most.",
    image: {
      url: "https://images.unsplash.com/photo-1745874864678-f464940bb513?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    publishedAt: "2024-12-08T09:15:00Z",
  },
  {
    id: "4",
    title: "Clean Water for All",
    quantity: 675,
    shortDesc: "Providing safe drinking water worldwide",
    longDesc:
      "Access to clean water is a basic human right. Our campaign focuses on building wells, installing water purification systems, and educating communities about water safety. Together, we can ensure that no one has to walk miles for clean water.",
    image: {
      url: "https://images.unsplash.com/photo-1541844053589-346841d0b34c?w=400&h=300&fit=crop",
    },
    publishedAt: "2024-12-05T16:45:00Z",
  },
  {
    id: "5",
    title: "Mental Health Support Program",
    quantity: 920,
    shortDesc: "Breaking the stigma around mental health",
    longDesc:
      "Mental health matters. Our program provides free counseling services, support groups, and educational workshops to help individuals overcome mental health challenges. We're working to create a world where seeking help is seen as a sign of strength.",
    image: {
      url: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
    },
    publishedAt: "2024-12-03T11:30:00Z",
  },
  {
    id: "6",
    title: "Renewable Energy Initiative",
    quantity: 1450,
    shortDesc: "Powering communities with solar energy",
    longDesc:
      "Transition communities to sustainable energy sources through solar panel installations and wind power projects. Our initiative not only reduces carbon emissions but also provides affordable, reliable energy to underserved areas while creating local jobs.",
    image: {
      url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop",
    },
    publishedAt: "2024-11-28T13:20:00Z",
  },
  {
    id: "7",
    title: "Feed the Hungry Campaign",
    quantity: 1800,
    shortDesc: "Fighting food insecurity in local communities",
    longDesc:
      "No one should go to bed hungry. Our food security campaign partners with local food banks, community kitchens, and farms to ensure nutritious meals reach those who need them most. Every dollar donated provides multiple meals to families in need.",
    image: {
      url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=300&fit=crop",
    },
    publishedAt: "2024-11-25T08:00:00Z",
  },
  {
    id: "8",
    title: "Wildlife Conservation Project",
    quantity: 725,
    shortDesc: "Protecting endangered species and their habitats",
    longDesc:
      "Join us in protecting endangered species through habitat conservation, anti-poaching efforts, and community education programs. Our work spans across multiple continents to ensure that future generations can witness the beauty of wildlife in their natural environments.",
    image: {
      url: "https://images.unsplash.com/photo-1549366021-9f761d040a94?w=400&h=300&fit=crop",
    },
    publishedAt: "2024-11-22T15:10:00Z",
  },
];

// Mock API function to simulate pagination
export const getMockCampaigns = (
  page: number = 1,
  pageSize: number = 4
): Campaign[] => {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  return mockCampaigns.slice(startIndex, endIndex);
};
