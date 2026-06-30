import { Suspense } from "react";
import { UploadBookForm } from "@/components/dashboard/upload-book-form";

export default function UploadBookPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <UploadBookForm />
    </Suspense>
  );
}
