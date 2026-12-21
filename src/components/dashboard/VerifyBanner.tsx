import { Hourglass } from "lucide-react";

export default function VerifyBanner() {
  return (
    <div className="mb-6 flex items-start gap-3 rounded-2xl border border-mango-400 bg-mango-100 p-4 text-mango-600" role="status">
      <Hourglass className="mt-0.5 h-5 w-5 shrink-0" />
      <p className="text-sm font-medium">
        Your account is waiting for admin verification. You can create batches after you are verified.
      </p>
    </div>
  );
}
