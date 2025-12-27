import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen, FileText, CheckCircle, Play, Pause, Maximize, Minimize, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';


const LecturePlayer = () => {
  const { courseId, lectureId } = useParams();
  const [completed, setCompleted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const playerRef = useRef(null);

  const lecture = {
    id: lectureId,
    title: 'Introduction to React Hooks',
    duration: '18:30',
    description: 'Learn about React Hooks including useState, useEffect, and custom hooks. Understand how hooks revolutionize functional components.',
  };

  const notes = `
# React Hooks Overview

## What are Hooks?
Hooks are functions that let you "hook into" React state and lifecycle features from function components.

## Basic Hooks
- **useState**: Manages state in functional components
- **useEffect**: Performs side effects in functional components
- **useContext**: Consumes context values

## Key Points
1. Hooks must be called at the top level
2. Only call hooks from React functions
3. Custom hooks can be created to share logic
  `;

  const curriculum = [
    { id: 1, title: 'Course Introduction', duration: '5:30', completed: true },
    { id: 2, title: 'Setting Up Environment', duration: '12:45', completed: true },
    { id: 3, title: 'Introduction to React Hooks', duration: '18:30', completed: false, current: true },
    { id: 4, title: 'useState Hook Deep Dive', duration: '22:15', completed: false },
    { id: 5, title: 'useEffect Hook Patterns', duration: '25:40', completed: false },
  ];

  const handleComplete = () => {
    setCompleted(true);
  };
  
  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      playerRef.current.requestFullscreen().catch(err => {
        alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{lecture.title} - EduPro LMS</title>
        <meta name="description" content={lecture.description} />
      </Helmet>

      <div className="space-y-6">
        {/* Back Button */}
        <Link
          to={`/student/courses/${courseId}`}
          className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to Course
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Player Section */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
              ref={playerRef}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl blur-xl" />
              <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl overflow-hidden">
                {/* Video Player Placeholder */}
                <div className="aspect-video bg-background flex items-center justify-center relative group">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-muted-foreground text-lg">Video Player Component</p>
                    <p className="text-muted-foreground text-sm mt-2">Ready for video integration</p>
                  </div>
                  {/* Player Controls */}
                   <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/30 backdrop-blur-sm flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button onClick={togglePlay} variant="ghost" size="icon">
                        {isPlaying ? <Pause className="text-white"/> : <Play className="text-white"/>}
                      </Button>
                      <div className="flex-1 mx-4">
                        {/* Progress bar placeholder */}
                        <div className="w-full h-2 bg-white/20 rounded-full">
                          <div className="w-1/3 h-full bg-blue-500 rounded-full"></div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon"><Settings className="text-white w-5 h-5"/></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="bg-slate-900 border-purple-500/20">
                            {[0.5, 1, 1.5, 2].map(speed => (
                                <DropdownMenuItem key={speed} onClick={() => setPlaybackSpeed(speed)} className={`text-gray-300 hover:bg-slate-800 ${playbackSpeed === speed ? 'bg-blue-500/20' : ''}`}>
                                  {speed}x
                                </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <Button onClick={toggleFullscreen} variant="ghost" size="icon">
                            {isFullscreen ? <Minimize className="text-white"/> : <Maximize className="text-white"/>}
                        </Button>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>

            {/* Lecture Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
              <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground mb-2">{lecture.title}</h1>
                    <p className="text-muted-foreground">{lecture.description}</p>
                  </div>
                  <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">{lecture.duration}</span>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={handleComplete}
                    disabled={completed}
                    className={`${
                      completed
                        ? 'bg-green-600 hover:bg-green-700'
                        : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700'
                    }`}
                  >
                    {completed ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Completed
                      </>
                    ) : (
                      'Mark as Complete'
                    )}
                  </Button>
                  <Button variant="outline" className="border-purple-500/50 hover:bg-purple-500/10">
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  <Button className="bg-secondary hover:bg-secondary/80">
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Tabs defaultValue="notes" className="space-y-6">
                <TabsList className="bg-card/50 border border-border">
                  <TabsTrigger value="notes">Lecture Notes</TabsTrigger>
                  <TabsTrigger value="resources">Resources</TabsTrigger>
                  <TabsTrigger value="qa">Q&A</TabsTrigger>
                </TabsList>

                <TabsContent value="notes">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
                    <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
                      <textarea className="w-full h-48 bg-transparent text-foreground resize-none outline-none" defaultValue={notes}></textarea>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="resources">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
                    <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
                      <p className="text-muted-foreground">Additional resources and downloadable materials will appear here.</p>
                      <ul className="mt-4 space-y-2">
                        <li className="flex items-center gap-2 text-blue-400 hover:underline"><FileText size={16} /><a href="#">React_Hooks_Cheatsheet.pdf</a></li>
                        <li className="flex items-center gap-2 text-blue-400 hover:underline"><FileText size={16} /><a href="#">Project_Files.zip</a></li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="qa">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
                    <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
                      <p className="text-muted-foreground">Q&A section for student discussions and instructor answers.</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>

          {/* Curriculum Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
            <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-bold text-foreground">Course Content</h3>
              </div>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {curriculum.map((item) => (
                  <Link
                    key={item.id}
                    to={`/student/courses/${courseId}/lecture/${item.id}`}
                    className={`block p-3 rounded-lg transition-colors ${
                      item.current
                        ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-purple-500/30'
                        : item.completed
                        ? 'bg-secondary/30 hover:bg-secondary/50'
                        : 'bg-secondary/30 hover:bg-secondary/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {item.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      ) : (
                        <div className={`w-5 h-5 rounded-full border-2 ${item.current ? 'border-blue-400' : 'border-muted-foreground'} mt-0.5 flex-shrink-0`} />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${item.current ? 'text-foreground' : 'text-muted-foreground'} line-clamp-2`}>
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{item.duration}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default LecturePlayer;