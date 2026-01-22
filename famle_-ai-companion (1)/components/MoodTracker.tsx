import React, { useState, useEffect, useMemo } from 'react';
import { UserProfile, MoodEntry, Mood } from '../types';

interface MoodTrackerProps {
    userProfile: UserProfile;
}

const MoodAnalytics: React.FC<{ history: MoodEntry[] }> = ({ history }) => {
    const [period, setPeriod] = useState<'30d' | 'all'>('30d');

    const filteredHistory = useMemo(() => {
        if (period === 'all') return history;
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        thirtyDaysAgo.setHours(0, 0, 0, 0);
        return history.filter(entry => new Date(entry.date) >= thirtyDaysAgo);
    }, [history, period]);

    const moodStats = useMemo(() => {
        const counts = new Map<Mood, number>();
        filteredHistory.forEach(entry => {
            entry.moods.forEach(mood => {
                counts.set(mood, (counts.get(mood) || 0) + 1);
            });
        });

        const sortedCounts = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
        const totalMoods = sortedCounts.reduce((sum, [, count]) => sum + count, 0);
        
        if (totalMoods === 0) return [];

        return sortedCounts.map(([mood, count]) => ({
            mood,
            count,
            percentage: Math.round((count / totalMoods) * 100),
        }));
    }, [filteredHistory]);

    return (
        <div className="flex-1 overflow-y-auto p-4 flex flex-col">
            <div className="flex justify-center mb-4 border border-gray-300 dark:border-gray-600 rounded-lg p-1 bg-primary-light dark:bg-primary-dark">
                <button onClick={() => setPeriod('30d')} className={`w-1/2 py-1 rounded-md text-sm font-semibold transition-colors duration-200 ${period === '30d' ? 'bg-brand text-white shadow' : 'text-text-light dark:text-text-dark'}`}>
                    Last 30 Days
                </button>
                <button onClick={() => setPeriod('all')} className={`w-1/2 py-1 rounded-md text-sm font-semibold transition-colors duration-200 ${period === 'all' ? 'bg-brand text-white shadow' : 'text-text-light dark:text-text-dark'}`}>
                    All Time
                </button>
            </div>
            {moodStats.length > 0 ? (
                 <div className="space-y-4">
                    {moodStats.map(({ mood, count, percentage }) => (
                        <div key={mood}>
                            <div className="flex justify-between items-center mb-1 text-sm">
                                <span className="font-medium text-text-light dark:text-text-dark">{mood}</span>
                                <span className="text-text-light/70 dark:text-text-dark/70">{count} {count === 1 ? 'day' : 'days'} ({percentage}%)</span>
                            </div>
                            <div className="w-full bg-primary-light dark:bg-primary-dark rounded-full h-2.5">
                                <div className="bg-accent-light dark:bg-accent-dark h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <p className="text-text-light/70 dark:text-text-dark/70">No mood data recorded in this period.</p>
                </div>
            )}
        </div>
    );
};


const MoodTracker: React.FC<MoodTrackerProps> = ({ userProfile }) => {
    const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [activeMoodView, setActiveMoodView] = useState<'calendar' | 'analytics'>('calendar');

    const moodHistoryKey = `famleMoodHistory_${userProfile.name}`;

    useEffect(() => {
        const storedHistory = localStorage.getItem(moodHistoryKey);
        if (storedHistory) {
            setMoodHistory(JSON.parse(storedHistory));
        }
    }, [moodHistoryKey]);

    const moodsByDate = useMemo(() => {
        const map = new Map<string, Mood[]>();
        moodHistory.forEach(entry => {
            const dateKey = new Date(entry.date).toDateString();
            map.set(dateKey, entry.moods);
        });
        return map;
    }, [moodHistory]);

    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startingDay = firstDayOfMonth.getDay();
    const daysInMonth = lastDayOfMonth.getDate();

    const changeMonth = (amount: number) => {
        setCurrentDate(prevDate => {
            const newDate = new Date(prevDate);
            newDate.setMonth(newDate.getMonth() + amount);
            return newDate;
        });
    };
    
    const renderCalendar = () => {
        const blanks = Array(startingDay).fill(null);
        const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
        const today = new Date();

        return [...blanks, ...days].map((day, index) => {
            if (!day) return <div key={`blank-${index}`} className="w-10 h-10"></div>;

            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const moods = moodsByDate.get(date.toDateString());
            const isToday = date.toDateString() === today.toDateString();

            return (
                <div key={day} className="flex flex-col items-center justify-center p-1">
                    <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${isToday ? 'bg-brand text-white' : 'text-text-light dark:text-text-dark'}`}>
                        {day}
                    </span>
                    <div className="flex mt-1 space-x-0.5 h-4">
                        {moods?.map((mood, i) => (
                           <span key={i} title={mood.split(' ')[1]} className="text-xs">{mood.split(' ')[0]}</span>
                        ))}
                    </div>
                </div>
            )
        });
    };

    return (
        <div className="flex-1 p-4 flex flex-col">
            <div className="flex justify-center mb-4 border border-gray-300 dark:border-gray-600 rounded-lg p-1 bg-primary-light dark:bg-primary-dark">
                <button onClick={() => setActiveMoodView('calendar')} className={`w-1/2 py-1 rounded-md text-sm font-semibold transition-colors duration-200 ${activeMoodView === 'calendar' ? 'bg-brand text-white shadow' : 'text-text-light dark:text-text-dark'}`}>
                    Calendar
                </button>
                <button onClick={() => setActiveMoodView('analytics')} className={`w-1/2 py-1 rounded-md text-sm font-semibold transition-colors duration-200 ${activeMoodView === 'analytics' ? 'bg-brand text-white shadow' : 'text-text-light dark:text-text-dark'}`}>
                    Analytics
                </button>
            </div>

            {activeMoodView === 'analytics' ? (
                <MoodAnalytics history={moodHistory} />
            ) : (
                <>
                <div className="flex items-center justify-between mb-4">
                    <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-primary-light dark:hover:bg-primary-dark">&lt;</button>
                    <h3 className="font-semibold text-lg text-text-light dark:text-text-dark">
                        {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </h3>
                    <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-primary-light dark:hover:bg-primary-dark">&gt;</button>
                </div>
                <div className="grid grid-cols-7 text-center text-xs text-text-light/70 dark:text-text-dark/70 mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day}>{day}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {renderCalendar()}
                </div>
                {moodHistory.length === 0 && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <p className="text-text-light/70 dark:text-text-dark/70">Your mood history will appear here.</p>
                        <p className="text-text-light/70 dark:text-text-dark/70 mt-2">Use the daily check-in to start tracking.</p>
                    </div>
                )}
                </>
            )}
        </div>
    );
};

export default MoodTracker;