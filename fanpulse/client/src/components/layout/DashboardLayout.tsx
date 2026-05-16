import { useParams, Link } from 'react-router-dom';
import { Activity } from 'lucide-react';
import FootballDashboard from '../dashboards/FootballDashboard';

export default function DashboardLayout() {
  const { sportId } = useParams();

  const renderDashboard = () => {
    switch (sportId) {
      case 'football':
        return <FootballDashboard />;
      default:
        return (
          <h2 className="text-2xl text-secondary-foreground font-mono">
            {sportId} visualization coming soon...
          </h2>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-4 border-b border-border/50 bg-secondary/30 backdrop-blur-md">
        <Link to="/" className="text-xl font-bold tracking-tighter flex items-center gap-2">
          <Activity className="text-primary w-5 h-5" />
          SportsPulse
        </Link>
        <div className="flex gap-4 items-center">
          <span className="text-sm font-mono text-primary border border-primary/30 px-3 py-1 rounded-full bg-primary/10">
            {sportId?.toUpperCase()} ARENA
          </span>
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold border border-primary/50">
            U
          </div>
        </div>
      </nav>

      {/* Main Dashboard Content */}
      <main className="flex-1 p-6 flex flex-col md:flex-row gap-6">
        {/* Left Col: Visualization */}
        <div className="flex-[2] bg-card border border-border/50 rounded-xl p-6 flex items-center justify-center shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          {renderDashboard()}
        </div>

        {/* Right Col: Engagement & Stats */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Fan Points Card */}
          <div className="bg-card border border-border/50 rounded-xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-16 -mt-16" />
            <h3 className="text-sm font-medium text-secondary-foreground uppercase tracking-wider mb-2">Your Fan Points</h3>
            <div className="text-4xl font-bold text-primary">2,450</div>
            <div className="text-sm text-green-400 mt-2 font-mono">+50 from last prediction</div>
          </div>

          {/* Active Engagement Module */}
          <div className="flex-1 bg-card border border-primary/30 rounded-xl p-6 shadow-[0_0_20px_rgba(0,217,255,0.1)] flex flex-col items-center justify-center text-center">
            <h3 className="text-lg font-bold mb-4">Predict the Scorer</h3>
            <p className="text-secondary-foreground mb-6 text-sm">Who will score the next goal?</p>
            <div className="grid grid-cols-2 gap-3 w-full">
              <button className="bg-secondary hover:bg-primary/20 hover:border-primary/50 border border-border transition-colors p-3 rounded-lg text-sm font-medium">Player A</button>
              <button className="bg-secondary hover:bg-primary/20 hover:border-primary/50 border border-border transition-colors p-3 rounded-lg text-sm font-medium">Player B</button>
              <button className="bg-secondary hover:bg-primary/20 hover:border-primary/50 border border-border transition-colors p-3 rounded-lg text-sm font-medium">Player C</button>
              <button className="bg-secondary hover:bg-primary/20 hover:border-primary/50 border border-border transition-colors p-3 rounded-lg text-sm font-medium">Player D</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
