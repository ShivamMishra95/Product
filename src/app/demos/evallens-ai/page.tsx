import type { Metadata } from "next";
import { EvalLensDemo } from "@/components/demos/EvalLensDemo";

export const metadata: Metadata = {
  title: "EvalLens AI — Live Demo",
  description:
    "Interactive AI data and feedback discovery engine with filterable charts, theme clustering, and source-linked evidence.",
};

export default function EvalLensPage() {
  return <EvalLensDemo />;
}
