import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Upload, Folder, FileText, Search, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const files = [
    { name: 'assignment-1.pdf', type: 'pdf', size: '1.2MB', modified: '2 days ago', status: 'Graded' },
    { name: 'project-proposal.docx', type: 'doc', size: '256KB', modified: '5 days ago', status: 'Submitted' },
    { name: 'lecture-notes.zip', type: 'zip', size: '15MB', modified: '1 week ago', status: '-' },
    { name: 'final-project.pptx', type: 'ppt', size: '5.4MB', modified: '2 hours ago', status: 'Draft' },
];

const fileIcons = {
    pdf: <FileText className="text-red-500" />,
    doc: <FileText className="text-blue-500" />,
    zip: <Folder className="text-yellow-500" />,
    ppt: <FileText className="text-orange-500" />,
};

const FileManagerPage = () => {
    return (
        <>
            <Helmet>
                <title>My Files - EduPro LMS</title>
            </Helmet>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-foreground">My Files</h1>
                    <Button><Upload className="w-4 h-4 mr-2" /> Upload File</Button>
                </div>

                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input placeholder="Search files..." className="pl-10 bg-background" />
                    </div>
                </div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                    <table className="w-full">
                        <thead className="border-b border-border">
                            <tr>
                                <th className="p-4 text-left font-semibold text-muted-foreground">Name</th>
                                <th className="p-4 text-left font-semibold text-muted-foreground">Size</th>
                                <th className="p-4 text-left font-semibold text-muted-foreground">Last Modified</th>
                                <th className="p-4 text-left font-semibold text-muted-foreground">Status</th>
                                <th className="p-4 text-right font-semibold text-muted-foreground"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {files.map((file, index) => (
                                <motion.tr 
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="border-b border-border last:border-0"
                                >
                                    <td className="p-4 flex items-center gap-3"><span className="w-6">{fileIcons[file.type]}</span>{file.name}</td>
                                    <td className="p-4 text-muted-foreground">{file.size}</td>
                                    <td className="p-4 text-muted-foreground">{file.modified}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${file.status === 'Graded' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                            {file.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            </div>
        </>
    );
};

export default FileManagerPage;