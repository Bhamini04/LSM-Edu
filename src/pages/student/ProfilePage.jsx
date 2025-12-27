import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { BookOpen, Award, BarChart3, Palette, Monitor, Moon, Sun, Save } from 'lucide-react';

const ProfilePage = () => {
    const { user } = useAuth();
    const { theme, setTheme } = useTheme();
    const [username, setUsername] = useState(user?.name || 'Demo User');
    const [profilePic, setProfilePic] = useState(null);
    const fileInputRef = useRef(null);

    const handlePicChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setProfilePic(URL.createObjectURL(e.target.files[0]));
        }
    };

    const stats = [
        { icon: BookOpen, label: 'Courses Enrolled', value: 8 },
        { icon: Award, label: 'Certificates', value: 3 },
        { icon: BarChart3, label: 'Avg. Score', value: '87%' },
    ];
    
    return (
        <>
            <Helmet>
                <title>My Profile - EduPro LMS</title>
                <meta name="description" content="Manage your profile, settings, and preferences." />
            </Helmet>

            <div className="space-y-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-4xl font-bold text-foreground">My Profile</h1>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-1 space-y-8">
                         <div className="relative bg-card p-8 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                            <div className="flex flex-col items-center">
                                <div className="relative mb-4">
                                    <Avatar className="w-32 h-32 text-4xl">
                                        {profilePic ? <img alt="Profile picture" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1578390432942-d323db577792" /> : <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">{username.charAt(0)}</AvatarFallback>}
                                    </Avatar>
                                    <Button size="icon" className="absolute bottom-0 right-0 rounded-full" onClick={() => fileInputRef.current.click()}>
                                        <Save className="w-5 h-5" />
                                    </Button>
                                    <input type="file" ref={fileInputRef} onChange={handlePicChange} className="hidden" accept="image/*" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground">{username}</h2>
                                <p className="text-muted-foreground">{user?.email}</p>
                            </div>
                            <div className="mt-8 grid grid-cols-3 gap-4">
                                {stats.map((stat, i) => (
                                    <div key={i} className="text-center">
                                        <stat.icon className="w-8 h-8 mx-auto text-primary mb-2" />
                                        <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                    
                    {/* Settings */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 space-y-8">
                        <div className="relative bg-card p-8 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                           <h3 className="text-2xl font-bold mb-6 text-foreground">Account Settings</h3>
                           <div className="space-y-6">
                                <div>
                                    <Label htmlFor="username" className="text-foreground">Username</Label>
                                    <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} className="bg-background"/>
                                </div>
                                <div>
                                    <Label htmlFor="email" className="text-foreground">Email (cannot be changed)</Label>
                                    <Input id="email" value={user?.email} disabled className="bg-background"/>
                                </div>
                                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Save Changes</Button>
                           </div>
                        </div>

                        <div className="relative bg-card p-8 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                           <h3 className="text-2xl font-bold mb-6 text-foreground">Theme & Personalization</h3>
                           <div className="space-y-4">
                                <Label className="text-foreground">Appearance</Label>
                                <div className="flex gap-4">
                                    <Button variant={theme === 'light' ? 'default' : 'outline'} onClick={() => setTheme('light')} className="w-full">
                                        <Sun className="w-4 h-4 mr-2"/> Light
                                    </Button>
                                    <Button variant={theme === 'dark' ? 'default' : 'outline'} onClick={() => setTheme('dark')} className="w-full">
                                        <Moon className="w-4 h-4 mr-2"/> Dark
                                    </Button>
                                </div>
                           </div>
                           <div className="space-y-4 mt-6">
                                <Label className="text-foreground">Language</Label>
                                <select className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground">
                                    <option>English</option>
                                    <option>Spanish</option>
                                    <option>French</option>
                                    <option>German</option>
                                </select>
                           </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
};

export default ProfilePage;