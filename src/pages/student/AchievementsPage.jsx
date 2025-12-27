import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useReactToPrint } from 'react-to-print';
import { useAuth } from '@/contexts/AuthContext';

const Certificate = React.forwardRef(({ studentName, courseName }, ref) => {
    return (
        <div ref={ref} className="w-[800px] h-[565px] bg-white text-black p-8 flex flex-col justify-between font-serif relative overflow-hidden">
            <div className="absolute inset-0 border-8 border-blue-800" />
            <div className="absolute inset-4 border-2 border-blue-800" />
            <div className="text-center">
                <p className="text-5xl font-bold text-blue-900">Certificate of Completion</p>
                <p className="text-lg mt-4">This certificate is proudly presented to</p>
            </div>
            <p className="text-center text-6xl font-extrabold text-purple-700 tracking-wider">{studentName || "Your Name Here"}</p>
            <p className="text-center text-lg">for successfully completing the course</p>
            <p className="text-center text-3xl font-semibold text-blue-900">"{courseName}"</p>
            <div className="flex justify-between items-end">
                <div>
                    <p className="border-t-2 border-gray-700 pt-1 text-center">Date</p>
                    <p className="text-center">{new Date().toLocaleDateString()}</p>
                </div>
                <Award className="w-24 h-24 text-yellow-500" />
                <div>
                    <p className="border-t-2 border-gray-700 pt-1 text-center">Signature</p>
                    <p className="text-center font-cursive text-2xl">EduPro LMS</p>
                </div>
            </div>
        </div>
    );
});


const AchievementsPage = () => {
    const { user } = useAuth();
    const [studentName, setStudentName] = useState(user?.name || '');
    const certificateRef = useRef();

    const badges = [
        { name: "Course Starter", icon: "🚀", unlocked: true },
        { name: "Quiz Whiz", icon: "🧠", unlocked: true },
        { name: "Perfect Score", icon: "💯", unlocked: false },
        { name: "Weekend Warrior", icon: "🤺", unlocked: true },
        { name: "Night Owl", icon: "🦉", unlocked: false },
        { name: "Serial Learner", icon: "📚", unlocked: true },
    ];
    
    const handlePrint = useReactToPrint({
      content: () => certificateRef.current,
    });

    return (
        <>
            <Helmet>
                <title>Achievements & Certificates - EduPro LMS</title>
            </Helmet>
            <div className="space-y-8">
                <h1 className="text-3xl font-bold text-foreground">Achievements</h1>

                {/* Badges Section */}
                <div className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                    <h2 className="text-2xl font-bold text-foreground mb-6">My Badges</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {badges.map((badge, index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: index * 0.1, type: 'spring' }}
                                className={`flex flex-col items-center gap-2 p-4 rounded-xl border ${badge.unlocked ? 'border-yellow-500 bg-yellow-500/10' : 'border-border'}`}
                            >
                                <div className={`text-5xl transition-all duration-500 ${badge.unlocked ? 'grayscale-0' : 'grayscale'}`}>{badge.icon}</div>
                                <p className="font-semibold text-center text-sm">{badge.name}</p>
                                {!badge.unlocked && <p className="text-xs text-muted-foreground">Locked</p>}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Certificate Generator */}
                <div className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                    <h2 className="text-2xl font-bold text-foreground mb-6">Certificate Generator</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                            <p className="mb-4 text-muted-foreground">Select a completed course and generate your certificate.</p>
                            <div className="space-y-4">
                                <div>
                                    <Label htmlFor="course">Completed Course</Label>
                                    <select id="course" className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground">
                                        <option>Advanced React Development</option>
                                        <option>UI/UX Design Masterclass</option>
                                    </select>
                                </div>
                                <div>
                                    <Label htmlFor="name">Name on Certificate</Label>
                                    <Input id="name" value={studentName} onChange={(e) => setStudentName(e.target.value)} className="bg-background"/>
                                </div>
                                <Button onClick={handlePrint} className="w-full">
                                    <Download className="w-4 h-4 mr-2" /> Generate & Download
                                </Button>
                            </div>
                        </div>
                        <motion.div whileHover={{ scale: 1.05, rotateY: 10 }} className="perspective-1000">
                             <Certificate ref={certificateRef} studentName={studentName} courseName="Advanced React Development" />
                        </motion.div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AchievementsPage;