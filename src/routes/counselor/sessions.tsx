import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Mic, MicOff, Video, VideoOff, Phone, MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/counselor/sessions")({ component: Sessions });

function Sessions() {
  const [s, setS] = useState(0);
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(true);
  useEffect(() => { const t = setInterval(()=>setS(x=>x+1), 1000); return ()=>clearInterval(t); }, []);
  const mm = String(Math.floor(s/60)).padStart(2,"0");
  const ss = String(s%60).padStart(2,"0");
  return (
    <div className="grid lg:grid-cols-[2fr_1fr] gap-4">
      <div className="rounded-2xl bg-card shadow-soft overflow-hidden">
        <div className="aspect-video gradient-hero relative flex items-center justify-center">
          <div className="h-32 w-32 rounded-full bg-white/20 flex items-center justify-center text-white text-3xl font-semibold">S</div>
          <div className="absolute top-3 left-3 bg-black/30 text-white text-xs px-2 py-1 rounded-full">● Live · {mm}:{ss}</div>
          <div className="absolute bottom-3 right-3 h-24 w-32 rounded-xl bg-card border-2 border-white flex items-center justify-center text-xs text-muted-foreground">You</div>
        </div>
        <div className="flex items-center justify-center gap-2 p-4">
          <Button size="icon" variant={mic?"default":"outline"} onClick={()=>setMic(!mic)} className={mic?"bg-[hsl(var(--primary))]":""}>{mic ? <Mic/> : <MicOff/>}</Button>
          <Button size="icon" variant={cam?"default":"outline"} onClick={()=>setCam(!cam)} className={cam?"bg-[hsl(var(--primary))]":""}>{cam ? <Video/> : <VideoOff/>}</Button>
          <Button size="icon" variant="destructive"><Phone/></Button>
          <Button size="icon" variant="outline"><MessageSquare/></Button>
        </div>
      </div>
      <div className="rounded-2xl bg-card shadow-soft p-5 flex flex-col">
        <h3 className="font-semibold">Session notes</h3>
        <Textarea className="flex-1 mt-3 min-h-64" placeholder="Write your session notes here…"/>
        <Button className="mt-3 bg-[hsl(var(--primary))]">Save notes</Button>
      </div>
    </div>
  );
}
