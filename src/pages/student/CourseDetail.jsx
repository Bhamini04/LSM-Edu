import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Clock,
  Users,
  Star,
  BookOpen,
  Play,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from '@/components/ui/tabs';
import { toast } from '@/components/ui/use-toast';

const CourseDetail = () => {
  const { courseId } = useParams();

  const course = {
    id: courseId,
    title: 'Complete Web Development Bootcamp',
    instructor: 'John Doe',
    description:
      'Master web development from scratch with this comprehensive bootcamp. Learn HTML, CSS, JavaScript, React, Node.js, and more.',
    category: 'Web Development',
    duration: '12h 30m',
    students: '5.2k',
    rating: '4.9',
    lectures: 45
  };

  const curriculum = [
    {
      title: 'Getting Started',
      lectures: [
        { id: 1, title: 'Course Introduction', duration: '5:30', completed: true },
        { id: 2, title: 'Setting Up Your Environment', duration: '12:45', completed: true },
        { id: 3, title: 'HTML Basics', duration: '25:20', completed: false }
      ]
    },
    {
      title: 'CSS Fundamentals',
      lectures: [
        { id: 4, title: 'CSS Syntax and Selectors', duration: '18:30', completed: false },
        { id: 5, title: 'Box Model and Layout', duration: '22:15', completed: false },
        { id: 6, title: 'Flexbox and Grid', duration: '28:40', completed: false }
      ]
    },
    {
      title: 'JavaScript Essentials',
      lectures: [
        { id: 7, title: 'Variables and Data Types', duration: '20:10', completed: false },
        { id: 8, title: 'Functions and Scope', duration: '24:35', completed: false },
        { id: 9, title: 'DOM Manipulation', duration: '30:20', completed: false }
      ]
    }
  ];

  const reviews = [
    { id: 1, name: 'Alice Cooper', rating: 5, comment: 'Excellent course!', date: '2 days ago' },
    { id: 2, name: 'Bob Martin', rating: 5, comment: 'Highly recommended!', date: '1 week ago' },
    { id: 3, name: 'Carol White', rating: 4, comment: 'Great content.', date: '2 weeks ago' }
  ];

  const handleEnroll = () => {
    toast({
      title: 'Enrolled Successfully!',
      description: 'You can now start learning this course.'
    });
  };

  return (
    <>
      <Helmet>
        <title>{course.title} - EduPro LMS</title>
        <meta name="description" content={course.description} />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-purple-900/40" />
          <div className="relative p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <span className="inline-block px-3 py-1 bg-blue-500 rounded-full text-sm text-white mb-4">
                {course.category}
              </span>

              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-muted-foreground mb-6">{course.description}</p>

              <div className="flex flex-wrap gap-6 text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  {course.students}
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  {course.rating}
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  {course.lectures} lectures
                </div>
              </div>

              <Button
                onClick={handleEnroll}
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600"
              >
                Enroll Now
              </Button>
            </div>

            <div className="relative aspect-video rounded-2xl overflow-hidden border">
              <img
                src="https://images.unsplash.com/photo-1517857974512-a7ff41e43896"
                alt="Course preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                  <Play className="w-8 h-8 text-blue-600 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="curriculum">
          <TabsList>
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="curriculum">
            {curriculum.map((section, index) => (
              <div key={index} className="mb-6">
                <h3 className="text-xl font-bold mb-3">{section.title}</h3>

                {section.lectures.map((lecture) => (
                  <Link
                    key={lecture.id}
                    to={`/student/courses/${courseId}/lecture/${lecture.id}`}
                    className="flex justify-between p-4 bg-muted rounded-lg mb-2"
                  >
                    <div className="flex items-center gap-3">
                      {lecture.completed ? (
                        <CheckCircle className="text-green-400" />
                      ) : (
                        <Play className="text-muted-foreground" />
                      )}
                      <span
                        className={`${
                          lecture.completed
                            ? 'line-through text-muted-foreground'
                            : ''
                        }`}
                      >
                        {lecture.title}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {lecture.duration}
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </TabsContent>

          <TabsContent value="reviews">
            {reviews.map((review) => (
              <div key={review.id} className="p-4 bg-card rounded-lg mb-4">
                <div className="flex justify-between mb-2">
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                  <div className="flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground">{review.comment}</p>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
};

export default CourseDetail;
