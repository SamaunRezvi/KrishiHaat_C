"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import BatchForm, { type BatchPayload } from "@/components/dashboard/BatchForm";
import VerifyBanner from "@/components/dashboard/VerifyBanner";
import EmptyState from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { api } from "@/lib/api";
import type { Crop } from "@/lib/types";

export default function AddBatchPage() {
  const router = useRouter();
  const { user } = useCurrentUser();
  const { data: crops, loading } = useApi<Crop[]>("/crops?active=true");

  if (!user) return null;

  if (!user.isVerified) {
    return (
      <>
        <VerifyBanner />
        <EmptyState title="Add Batch is locked" text="An admin needs to verify your operator account before you can post a harvest." action={<Link href="/dashboard/operator" className="btn-primary">Back to overview</Link>} />
      </>
    );
  }

  async function create(payload: BatchPayload) {
    await api("/batches", { method: "POST", auth: true, body: payload });
    toast.success("Batch created and open for pre-orders");
    router.push("/dashboard/operator/my-batches");
  }

  return (
    <>
      <PageHeader title="Add a batch" subtitle="Post an upcoming harvest for buyers to pre-order." />
      <div className="card p-5 sm:p-7">
        {loading || !crops ? <Skeleton className="h-96" /> : (
          <BatchForm crops={crops} operator={{ name: user.name, email: user.email, farmName: user.farmName }} submitLabel="Create batch" onSubmit={create} />
        )}
      </div>
    </>
  );
}
