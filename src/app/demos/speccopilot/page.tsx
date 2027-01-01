import type { Metadata } from "next";
import { SpecCopilotDemo } from "@/components/demos/SpecCopilotDemo";

export const metadata: Metadata = {
  title: "SpecCopilot — Live Demo",
  description:
    "Human-in-the-loop AI feedback-to-PRD studio with structured extraction, eval rubric comparison, and Markdown/CSV export.",
};

export default function SpecCopilotPage() {
  return <SpecCopilotDemo />;
}
