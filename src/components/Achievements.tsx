import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Star, BookOpen, Flame, Target } from 'lucide-react';

interface AchievementsProps {
  totalNotes: number;
  tasksCompleted: number;
  streak?: number;
}

const Achievements: React.FC<AchievementsProps> = ({ totalNotes, tasksCompleted, streak = 0 }) => {
  const achievements = [
    {
      id: 'first_note',
      title: 'First Step',
      description: 'Created your first note',
      icon: <Star className="w-5 h-5 text-orange-400" />,
      unlocked: totalNotes >= 1,
    },
    {
      id: 'bookworm',
      title: 'Bookworm',
      description: 'Created 10+ notes',
      icon: <BookOpen className="w-5 h-5 text-blue-500" />,
      unlocked: totalNotes >= 10,
    },
    {
      id: 'task_master',
      title: 'Task Master',
      description: 'Completed 5+ tasks today',
      icon: <Target className="w-5 h-5 text-teal-500" />,
      unlocked: tasksCompleted >= 5,
    },
    {
      id: 'hot_streak',
      title: 'On Fire',
      description: '3 day study streak',
      icon: <Flame className="w-5 h-5 text-orange-500" />,
      unlocked: streak >= 3,
    },
    {
      id: 'scholar',
      title: 'Scholar',
      description: 'Created 50+ notes',
      icon: <Trophy className="w-5 h-5 text-blue-600" />,
      unlocked: totalNotes >= 50,
    }
  ];

  return (
    <Card className="shadow-lg border-blue-200/30 dark:border-blue-800/30 bg-gradient-to-br from-card to-blue-50/30 dark:to-blue-950/20">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Trophy className="w-5 h-5 text-orange-400" />
          Achievements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {achievements.map(ach => (
            <div 
              key={ach.id} 
              className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-300 ${ach.unlocked ? 'bg-blue-50/50 dark:bg-blue-900/20 border-blue-200/50 dark:border-blue-700/30 shadow-sm hover:scale-105 hover:shadow-md' : 'bg-muted/50 border-muted opacity-60 grayscale'}`}
            >
              <div className="p-2 rounded-full bg-background shadow-sm mb-2">
                {ach.icon}
              </div>
              <span className="text-sm font-medium text-center leading-tight mb-1">{ach.title}</span>
              <span className="text-[10px] text-muted-foreground text-center">{ach.description}</span>
              {ach.unlocked && <Badge variant="secondary" className="mt-2 text-[9px] px-1.5 py-0 bg-blue-100/60 dark:bg-blue-800/30 text-blue-700 dark:text-blue-300">Unlocked</Badge>}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default Achievements;
