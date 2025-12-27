import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smile, Paperclip } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const TypingIndicator = () => (
    <motion.div initial={{ y: 5, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex items-center gap-1 p-2">
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-2 h-2 bg-muted-foreground rounded-full" />
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.1 }} className="w-2 h-2 bg-muted-foreground rounded-full" />
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 bg-muted-foreground rounded-full" />
    </motion.div>
);

const DiscussionsPage = () => {
    const [messages, setMessages] = useState([
        { id: 1, user: 'John Doe', text: 'Hey everyone, I am having trouble with the useState hook example.', time: '10:30 AM', avatar: 'JD' },
        { id: 2, user: 'You', text: 'Hi John, can you share the code snippet?', time: '10:31 AM', avatar: 'U' },
        { id: 3, user: 'Sarah J.', text: 'Make sure you are not calling it inside a conditional block!', time: '10:32 AM', avatar: 'SJ' },
    ]);
    const [newMessage, setNewMessage] = useState('');

    const handleSend = () => {
        if (newMessage.trim() === '') return;
        setMessages([...messages, { id: Date.now(), user: 'You', text: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), avatar: 'U' }]);
        setNewMessage('');
    };

    return (
        <>
            <Helmet>
                <title>Discussions - EduPro LMS</title>
            </Helmet>
            <div className="h-[calc(100vh-8rem)] flex flex-col">
                <h1 className="text-3xl font-bold text-foreground mb-6">Course Discussions</h1>
                <div className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50 flex-1 flex flex-col">
                    <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                        <AnimatePresence>
                        {messages.map((msg, index) => (
                            <motion.div
                                key={msg.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className={`flex gap-3 items-start ${msg.user === 'You' ? 'justify-end' : ''}`}
                            >
                                {msg.user !== 'You' && <Avatar><AvatarFallback className="bg-primary/20 text-primary-foreground">{msg.avatar}</AvatarFallback></Avatar>}
                                <div className={`max-w-xs lg:max-w-md p-3 rounded-xl ${msg.user === 'You' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                                    <p className="font-semibold text-sm">{msg.user}</p>
                                    <p>{msg.text}</p>
                                    <p className="text-xs opacity-70 mt-1 text-right">{msg.time}</p>
                                </div>
                                {msg.user === 'You' && <Avatar><AvatarFallback className="bg-blue-500 text-white">{msg.avatar}</AvatarFallback></Avatar>}
                            </motion.div>
                        ))}
                        </AnimatePresence>
                        {/* <TypingIndicator /> */}
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                        <Button variant="ghost" size="icon"><Smile className="text-muted-foreground" /></Button>
                        <Button variant="ghost" size="icon"><Paperclip className="text-muted-foreground" /></Button>
                        <Input 
                            value={newMessage} 
                            onChange={(e) => setNewMessage(e.target.value)} 
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type a message..." 
                            className="bg-background"
                        />
                        <Button onClick={handleSend}><Send className="w-4 h-4" /></Button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DiscussionsPage;