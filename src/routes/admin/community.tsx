import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Heart, Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/apiClient";

interface PostItem {
  id: string;
  title: string;
  author: string;
  likes: number;
}

export const Route = createFileRoute("/admin/community")({ component: Community });

function Community() {
  const [posts, setPosts] = useState<PostItem[]>([]);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const response = await apiRequest<{ posts: PostItem[] }>("/api/post");
        setPosts(response.posts);
      } catch (error) {
        console.error("Failed to load community posts", error);
      }
    };
    void loadPosts();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">Posts & events</h3>
        <Button className="bg-[hsl(var(--primary))]"><Plus className="h-4 w-4 mr-1"/>New post</Button>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map(p=>(
          <div key={p.id} className="rounded-2xl bg-card shadow-soft p-5">
            <div className="h-32 rounded-xl gradient-sage mb-3"/>
            <div className="font-semibold">{p.title}</div>
            <div className="text-sm text-muted-foreground mt-1">by {p.author}</div>
            <div className="flex items-center justify-between mt-3 text-sm">
              <span className="flex items-center gap-1 text-muted-foreground"><Heart className="h-4 w-4"/> {p.likes}</span>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost">Edit</Button>
                <Button size="sm" variant="ghost">Delete</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
