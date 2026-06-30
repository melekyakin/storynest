import { Suspense } from "react";
import { CreateStoryForm } from "@/components/dashboard/create-story-form";

export default function CreateStoryPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <CreateStoryForm />
    </Suspense>
  );
}
