import type { Metadata } from "next";
import { FlowPilotDemo } from "@/components/demos/FlowPilotDemo";

export const metadata: Metadata = {
  title: "FlowPilot AI — Live Demo",
  description:
    "Operational workflow prototype demonstrating AI triage, human approval gates, failure injection, and idempotent retries.",
};

export default function FlowPilotPage() {
  return <FlowPilotDemo />;
}
