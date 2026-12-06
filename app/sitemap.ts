import type { MetadataRoute } from "next";

const SITE = "https://helenadntt.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/tech", "/model", "/athlete", "/leader", "/all-access", "/contact"].map((path) => ({
    url: `${SITE}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
