import type { Metadata } from "next";
import ScrollProgress from "@/components/ScrollProgress";
import Header from "@/components/Header";
import GalleryWall from "@/components/GalleryWall";
import Trial from "@/components/Trial";

export const metadata: Metadata = {
  title: "Gallery — Iron Addicts Gym, Uttarpara",
  description: "Photos from the floor at Iron Addicts: the equipment, the training and the members who show up.",
};

export default function GalleryPage() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <GalleryWall />
      <Trial />
    </>
  );
}
