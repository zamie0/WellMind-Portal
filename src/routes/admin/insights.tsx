import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { apiRequest } from "@/lib/apiClient";

interface MoodTrendItem {
  day: string;
  mood: number;
  sleep: number;
  heart: number;
}

export const Route = createFileRoute("/admin/insights")({ component: Insights });

function Chart({ title, dataKey, color, data }: { title:string; dataKey:string; color:string; data: MoodTrendItem[] }) {
  return (
    <div className="rounded-2xl bg-card shadow-soft p-5">
      <h3 className="font-semibold mb-3">{title}</h3>
      <div className="h-56">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))"/>
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))"/>
            <YAxis stroke="hsl(var(--muted-foreground))"/>
            <Tooltip/>
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={{r:4}}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Insights() {
  const [moodTrend, setMoodTrend] = useState<MoodTrendItem[]>([]);

  useEffect(() => {
    const loadTrend = async () => {
      try {
        const response = await apiRequest<{ moodTrend: MoodTrendItem[] }>("/api/dashboard");
        setMoodTrend(response.moodTrend);
      } catch (error) {
        console.error("Failed to load insights data", error);
      }
    };
    void loadTrend();
  }, []);

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Chart title="Average sleep (hours)" dataKey="sleep" color="hsl(var(--primary))" data={moodTrend}/>
      <Chart title="Average heart rate (bpm)" dataKey="heart" color="hsl(var(--accent))" data={moodTrend}/>
      <Chart title="Mood score" dataKey="mood" color="hsl(var(--sage-dark))" data={moodTrend}/>
      <div className="rounded-2xl gradient-sage p-5">
        <h3 className="font-semibold">AI Insight</h3>
        <p className="text-sm mt-2 text-muted-foreground">
          Users sleeping less than 6h show a 38% higher likelihood of low mood the next day.
          Consider sending evening wind-down nudges to the top 100 at-risk users.
        </p>
      </div>
    </div>
  );
}
