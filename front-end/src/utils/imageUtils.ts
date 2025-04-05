export const getThumbnailUrl = (imageUrl: string): string => {
  const parts = imageUrl.split("/");
  const filename = parts.pop()!;
  const thumbnailFilename = `thumbnail_${filename}`;
  return [...parts, thumbnailFilename].join("/");
};