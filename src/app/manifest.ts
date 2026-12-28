import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FIXMAN – Software Development & IT Consulting",
    short_name: "FIXMAN",
    description: "Software development and IT consulting from Slovenia.",
    start_url: "/en",
    display: "browser",
    background_color: "#f6f5f1",
    theme_color: "#0e1624",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
