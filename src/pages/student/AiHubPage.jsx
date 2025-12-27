import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Sparkles, Upload, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const AiHubPage = () => {
    return (
        <>
            <Helmet>
                <title>AI Hub - EduPro LMS</title>
            </Helmet>
            <div className="space-y-8">
                <div className="flex items-center gap-3">
                    <Sparkles className="w-8 h-8 text-primary" />
                    <h1 className="text-3xl font-bold text-foreground">AI Hub</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Ask AI Doubt */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                        <div className="flex items-center gap-3 mb-4">
                            <Bot className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold text-foreground">Ask AI Doubt</h2>
                        </div>
                        <div className="h-64 bg-background rounded-lg p-4 mb-4 flex flex-col gap-4 overflow-y-auto">
                            <div className="flex gap-2">
                                <Avatar className="w-8 h-8"><AvatarFallback className="bg-primary/20">AI</AvatarFallback></Avatar>
                                <div className="p-3 rounded-lg bg-secondary">How can I help you today?</div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Textarea placeholder="Type your doubt here..." className="bg-background" />
                            <Button>Send</Button>
                        </div>
                    </motion.div>

                    {/* AI Feedback */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{delay: 0.1}} className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                         <div className="flex items-center gap-3 mb-4">
                            <Sparkles className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold text-foreground">Get AI Feedback</h2>
                        </div>
                        <div className="h-64 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center text-muted-foreground mb-4">
                            <Upload className="w-12 h-12 mb-2" />
                            <p>Drag & drop your assignment here</p>
                            <p className="text-sm">or</p>
                            <Button variant="link">Browse files</Button>
                        </div>
                        <Button className="w-full">Upload for Feedback</Button>
                    </motion.div>
                </div>

                {/* AI Course Recommendations */}
                 <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{delay: 0.2}} className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                    <h2 className="text-2xl font-bold text-foreground mb-4">AI Recommendations</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="p-4 bg-secondary rounded-lg">
                                <h3 className="font-semibold text-foreground">Recommended Course {i}</h3>
                                <p className="text-sm text-muted-foreground">Based on your progress in React.</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </>
    );
};

export default AiHubPage;