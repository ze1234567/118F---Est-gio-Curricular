export interface Campaign {
  title: string;
  quantity: number;
  shortDesc?: string;
  longDesc?: string;
  image: Image;
  publishedAt:string;
}

export interface Image {
  formats?: Formats;
  url?: string;
}

export interface Formats {
  thumbnail?: Thumbnail;
}

export interface Thumbnail {
  url?: string;
}
