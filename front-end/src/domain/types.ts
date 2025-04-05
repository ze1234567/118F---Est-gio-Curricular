export interface Campaign {
  title: string;
  quantity: number;
  shortDesc?: string;
  longDesc?: string;
  image: Image;
  publishedAt:string;
}

export interface Image {
  url: string;
}

