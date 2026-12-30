import type { Metadata } from "next";
import { ChapterPage } from "@/components/board/ChapterPage";

export const metadata: Metadata = { title: "VINdicated at SJSU" };

export default function SjsuBoardPage() {
  return <ChapterPage chapter="sjsu" />;
}
