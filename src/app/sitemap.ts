import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://globalbookbees.com";
  const currentDate = new Date();

  const staticPages = [
    "",
    "fiction",
    "non-fiction",
    "bestsellers",
    "science-kits",
    "childrens-books",
    "comics",
    "diy-kits",
  ];

  return staticPages.map((path) => ({
    url: `${baseUrl}/${path}`,
    lastModified: currentDate,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1.0 : 0.8,
  }));
}
