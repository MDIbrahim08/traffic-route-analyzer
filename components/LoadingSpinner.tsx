import { Loader2 } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[400px]">
      <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
    </div>
  );
}
