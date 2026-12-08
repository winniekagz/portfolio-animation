import type { Metadata } from "next";
import { MindExperience } from "@/components/mind/MindExperience";

export const metadata: Metadata = {
  title: "The Curious Mind",
  description:
    "An illustrated, explorable look at how Winfred Kagendo follows questions across disciplines. A guided story, a free map of ideas, and a laboratory of experiments.",
  alternates: { canonical: "https://labs.winfredkagendo.com/mind" },
  openGraph: {
    title: "The Curious Mind | Winfred Kagendo Labs",
    description: "Follow a question. A guided story, a map of ideas, and a laboratory of experiments.",
    url: "https://labs.winfredkagendo.com/mind",
    type: "website",
  },
};

export default function MindPage() {
  return <MindExperience />;
}
