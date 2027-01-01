import type { Metadata } from "next";
import { LaunchDeskDemo } from "@/components/demos/LaunchDeskDemo";

export const metadata: Metadata = {
  title: "LaunchDesk — Live Demo",
  description:
    "Interactive TPM workbench with weighted prioritisation scorecard, Go/No-Go release gate, RAID log, and executive report generator.",
};

export default function LaunchDeskPage() {
  return <LaunchDeskDemo />;
}
