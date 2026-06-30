import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const flaggedStories = [
  { id: "1", title: "Adventure in the Dark Forest", reason: "horror", severity: "medium", date: "2 hours ago" },
  { id: "2", title: "The Battle Story", reason: "violence", severity: "high", date: "1 day ago" },
];

export default function ModerationPage() {
  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Content Moderation</h1>
      <div className="space-y-4">
        {flaggedStories.map((story) => (
          <Card key={story.id}>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{story.title}</h3>
                <div className="flex gap-2 mt-1">
                  <Badge variant="warning">{story.reason}</Badge>
                  <Badge variant={story.severity === "high" ? "danger" : "warning"}>{story.severity}</Badge>
                  <span className="text-sm text-gray-500">{story.date}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm">Review</Button>
                <Button variant="danger" size="sm">Remove</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
