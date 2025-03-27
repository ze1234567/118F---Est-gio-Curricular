export interface Campaign {
  title: string;
  quantity: number;
  shortDesc?: string;
  longDesc?: string;
  image: Image;
  publishedAt:string;
}

export interface Image {
  id?: number;
  documentId?: string;
  name?: string;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number;
  height?: number;
  formats?: Formats;
  url?: string;
}

export interface Formats {
  thumbnail?: Thumbnail;
}

export interface Thumbnail {
  name?: string;
  hash?: string;
  ext?: string;
  mime?: string;
  path?: string | null;
  width?: number;
  height?: number;
  size?: number;
  sizeInBytes?: number;
  url?: string;
}
