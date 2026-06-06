export const moodTrend = [
  { day: "Mon", mood: 6, sleep: 7.2, heart: 72 },
  { day: "Tue", mood: 7, sleep: 6.8, heart: 75 },
  { day: "Wed", mood: 5, sleep: 5.5, heart: 80 },
  { day: "Thu", mood: 8, sleep: 7.8, heart: 70 },
  { day: "Fri", mood: 7, sleep: 7.1, heart: 73 },
  { day: "Sat", mood: 9, sleep: 8.4, heart: 68 },
  { day: "Sun", mood: 8, sleep: 8.0, heart: 71 },
];

export const users = [
  { id: "U-1001", name: "Sara Ahmed", email: "sara@wellmind.app", risk: 82, mood: "Anxious", counselor: "Dr. Layla", status: "Active" },
  { id: "U-1002", name: "Omar Khaled", email: "omar@wellmind.app", risk: 24, mood: "Happy", counselor: "Dr. Noah", status: "Active" },
  { id: "U-1003", name: "Mariam Nasser", email: "mariam@wellmind.app", risk: 58, mood: "Stressed", counselor: "Dr. Layla", status: "Active" },
  { id: "U-1004", name: "Yousef Ali", email: "yousef@wellmind.app", risk: 12, mood: "Neutral", counselor: "—", status: "Inactive" },
  { id: "U-1005", name: "Nora Mahmoud", email: "nora@wellmind.app", risk: 91, mood: "Exhausted", counselor: "Dr. Noah", status: "Active" },
];

export const counselors = [
  { id: "C-01", name: "Dr. Layla Hassan", specialization: "Anxiety & Depression", rating: 4.9, status: "Approved", clients: 24 },
  { id: "C-02", name: "Dr. Noah Ibrahim", specialization: "Sleep Disorders", rating: 4.7, status: "Approved", clients: 18 },
  { id: "C-03", name: "Dr. Hana Saad", specialization: "Trauma & PTSD", rating: 4.8, status: "Pending", clients: 0 },
  { id: "C-04", name: "Dr. Karim Adel", specialization: "Family Therapy", rating: 4.6, status: "Pending", clients: 0 },
];

export const appointments = [
  { id: "A-1", client: "Sara Ahmed", counselor: "Dr. Layla", time: "09:00 AM", date: "Today", status: "Confirmed" },
  { id: "A-2", client: "Mariam Nasser", counselor: "Dr. Layla", time: "11:30 AM", date: "Today", status: "Pending" },
  { id: "A-3", client: "Omar Khaled", counselor: "Dr. Noah", time: "02:00 PM", date: "Today", status: "Confirmed" },
  { id: "A-4", client: "Nora Mahmoud", counselor: "Dr. Noah", time: "10:00 AM", date: "Tomorrow", status: "Confirmed" },
];

export const alerts = [
  { id: "AL-1", user: "Nora Mahmoud", severity: "High", reason: "Heart rate spike + low mood", time: "10 min ago" },
  { id: "AL-2", user: "Sara Ahmed", severity: "High", reason: "Sleep < 4h for 3 days", time: "1 hr ago" },
  { id: "AL-3", user: "Mariam Nasser", severity: "Medium", reason: "Mood dropped 40%", time: "Today" },
];

export const posts = [
  { id: "P-1", title: "Mindful breathing in 5 minutes", author: "Dr. Layla", likes: 124 },
  { id: "P-2", title: "Volunteer: Community walk Saturday", author: "Admin", likes: 88 },
  { id: "P-3", title: "Sleep hygiene basics", author: "Dr. Noah", likes: 56 },
];

export const healthData = {
  sleep: [
    { day: "Mon", hours: 7.2, quality: 78 },
    { day: "Tue", hours: 6.8, quality: 70 },
    { day: "Wed", hours: 4.5, quality: 42 },
    { day: "Thu", hours: 7.8, quality: 82 },
    { day: "Fri", hours: 5.1, quality: 50 },
    { day: "Sat", hours: 8.4, quality: 88 },
    { day: "Sun", hours: 8.0, quality: 85 },
  ],
  heart: [
    { time: "00", bpm: 62 }, { time: "04", bpm: 58 }, { time: "08", bpm: 78 },
    { time: "12", bpm: 92 }, { time: "16", bpm: 110 }, { time: "20", bpm: 84 },
  ],
  spo2: [
    { day: "Mon", value: 98 }, { day: "Tue", value: 97 }, { day: "Wed", value: 94 },
    { day: "Thu", value: 98 }, { day: "Fri", value: 95 }, { day: "Sat", value: 99 }, { day: "Sun", value: 98 },
  ],
  steps: [
    { day: "Mon", steps: 6420 }, { day: "Tue", steps: 8100 }, { day: "Wed", steps: 3200 },
    { day: "Thu", steps: 9500 }, { day: "Fri", steps: 4100 }, { day: "Sat", steps: 12400 }, { day: "Sun", steps: 7800 },
  ],
};

export const mindBuddyChat = [
  { role: "user", time: "Mon 9:02 AM", text: "I couldn't sleep again last night. My mind keeps racing." },
  { role: "ai", time: "Mon 9:02 AM", text: "I'm sorry you're going through that. Would you like to try a 4-7-8 breathing exercise together?" },
  { role: "user", time: "Mon 9:05 AM", text: "Maybe later. I just feel overwhelmed with work and exams." },
  { role: "ai", time: "Mon 9:05 AM", text: "That sounds heavy. Let's break it down — what feels most urgent right now?" },
  { role: "user", time: "Wed 8:14 PM", text: "I had a panic attack at the library today." },
  { role: "ai", time: "Wed 8:14 PM", text: "Thank you for trusting me with that. You're safe now. I'm flagging this for your counselor so they can check in." },
  { role: "user", time: "Fri 11:30 PM", text: "Feeling a bit better. The breathing helped." },
  { role: "ai", time: "Fri 11:30 PM", text: "That's wonderful to hear. Small wins matter. Keep going." },
];

export const clientNotes = [
  { date: "2025-05-22", author: "Dr. Layla", text: "Discussed sleep hygiene and breathing techniques. Client engaged well." },
  { date: "2025-05-15", author: "Dr. Layla", text: "Initial assessment — moderate anxiety, sleep disturbance." },
];

export const sessionHistory = [
  { date: "2025-05-22", duration: "45 min", type: "Video" },
  { date: "2025-05-15", duration: "30 min", type: "Chat" },
  { date: "2025-05-08", duration: "50 min", type: "Video" },
];