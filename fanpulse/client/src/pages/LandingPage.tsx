import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Activity, Trophy, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const SPORTS = [
  { id: 'football', name: 'Football', icon: Activity, live: 'Man City vs Arsenal · HT · 1-0' },
  { id: 'basketball', name: 'Basketball', icon: Trophy, live: 'Lakers vs Celtics · Q3 · 87-92' },
  { id: 'f1', name: 'Formula 1', icon: PlayCircle, live: 'Monaco GP · Lap 45/78' },
  { id: 'cricket', name: 'Cricket', icon: Activity, live: 'IND vs AUS · 120/3 (20.0)' },
  { id: 'tennis', name: 'Tennis', icon: Trophy, live: 'Alcaraz vs Sinner · Set 2 · 4-4' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-hidden">
      {/* Background Gradient Effect */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 border-b border-border/50 backdrop-blur-md sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <Activity className="text-primary" />
          SportsPulse
        </div>
        <div className="flex gap-4">
          <Button variant="ghost">Leaderboard</Button>
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">Sign In</Button>
        </div>
      </nav>

      {/* Live Now Ticker */}
      <div className="bg-secondary/50 border-b border-border overflow-hidden whitespace-nowrap py-2 flex items-center">
        <div className="px-4 font-bold text-destructive animate-pulse flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-destructive" /> LIVE NOW
        </div>
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex gap-8 px-4"
        >
          {SPORTS.map(s => (
            <span key={s.id} className="text-sm text-secondary-foreground font-mono">
              <span className="text-primary">{s.name}</span>: {s.live}
            </span>
          ))}
          {SPORTS.map(s => (
            <span key={`${s.id}-dup`} className="text-sm text-secondary-foreground font-mono">
              <span className="text-primary">{s.name}</span>: {s.live}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Feel Every <span className="text-primary drop-shadow-[0_0_15px_rgba(0,217,255,0.5)]">Moment</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-secondary-foreground max-w-2xl mb-12"
        >
          The ultimate second-screen experience. Predict plays, react in real-time, and climb the global leaderboard alongside thousands of fans.
        </motion.p>
        
        {/* Sport Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full max-w-6xl">
          {SPORTS.map((sport, i) => (
            <motion.div
              key={sport.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <Link to={`/sport/${sport.id}`}>
                <Card className="h-full bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,255,0.15)] group hover:-translate-y-1">
                  <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                    <div className="p-4 rounded-full bg-secondary group-hover:bg-primary/20 transition-colors">
                      <sport.icon className="w-8 h-8 text-primary group-hover:drop-shadow-[0_0_8px_rgba(0,217,255,0.8)]" />
                    </div>
                    <h3 className="font-bold text-lg">{sport.name}</h3>
                    <p className="text-xs text-secondary-foreground font-mono">{sport.live}</p>
                    <Button className="w-full mt-2 bg-primary/10 text-primary hover:bg-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      Enter Arena
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
