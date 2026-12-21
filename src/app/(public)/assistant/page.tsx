import type { Metadata } from "next";
import AssistantChat from "@/components/assistant/AssistantChat";

export const metadata: Metadata = { title: "AI Harvest Assistant" };

export default function AssistantPage() {
  return (
    <div className="container-page section">
      <h1 className="section-title">Harvest Assistant</h1>
      <p className="section-sub">Tell us what you need, like &quot;10 kg of fragrant rice for a wedding&quot;, and the assistant suggests open batches from the platform.</p>
      <div className="mt-8">
        <AssistantChat />
      </div>
    </div>
  );
}
