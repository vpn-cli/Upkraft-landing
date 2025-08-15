"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { 
  Home, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  ClipboardList, 
  Music, 
  Music2, 
  CreditCard, 
  Users, 
  Settings, 
  LogOut,
  Search,
  MessageCircle,
  Bell,
  User,
  BookOpen as CourseIcon,
  Award,
  ArrowRight,
  Eye
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Dashboard = () => {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP animations
    const tl = gsap.timeline();

    // Animate sidebar
    tl.fromTo(sidebarRef.current, 
      { x: -300, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
    );

    // Animate header
    tl.fromTo(headerRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
      "-=0.4"
    );

    // Animate content cards
    const animateCards = contentRef.current?.querySelectorAll('.animate-card');
    if (animateCards) {
      tl.fromTo(animateCards,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" },
        "-=0.2"
      );
    }

    // Animate progress bars
    gsap.to('.progress-animate', {
      width: '100%',
      duration: 1.5,
      ease: "power2.out",
      delay: 1
    });

    // Animate gauge circles
    gsap.to('.gauge-animate', {
      strokeDasharray: '251.2',
      duration: 2,
      ease: "power2.out",
      delay: 1.2
    });

  }, []);

  const navigationItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: GraduationCap, label: 'My Students' },
    { icon: BookOpen, label: 'My Courses' },
    { icon: Calendar, label: 'Calendar' },
    { icon: ClipboardList, label: 'Assignment' },
    { icon: Music, label: 'Music Library' },
    { icon: Music2, label: 'Practice Studio' },
    { icon: CreditCard, label: 'Payment Summary' },
    { icon: Users, label: 'Refer & Earn' },
    { icon: Settings, label: 'Settings' },
  ];

  const upcomingLessons = [
    { date: '21 July', time: '2:00-3:00 PM', course: 'Introduction to Piano', students: 'Eunice Robel & Arnold Hayes' },
    { date: '22 July', time: '4:00-5:00 PM', course: 'Finger Warmups', students: 'Eunice Robel & Arnold Hayes' },
    { date: '23 July', time: '3:00-4:00 PM', course: 'Simple Chords', students: 'Sarah Johnson' },
    { date: '24 July', time: '5:00-6:00 PM', course: 'Rhythm Basics', students: 'Mike Chen' },
    { date: '25 July', time: '2:30-3:30 PM', course: 'Simple Melodies', students: 'Emma Wilson' },
    { date: '26 July', time: '4:30-5:30 PM', course: 'Treble & Bass Clef', students: 'David Brown' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div ref={sidebarRef} className="w-64 bg-purple-600 text-white flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold">UPKRAFT</h1>
        </div>
        
        <nav className="flex-1 px-4">
          {navigationItems.map((item, index) => (
            <div
              key={item.label}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 cursor-pointer transition-colors ${
                item.active ? 'bg-white bg-opacity-20 text-white' : 'text-white hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="p-4">
          <div className="flex items-center space-x-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-white hover:bg-opacity-10 transition-colors">
            <LogOut size={20} />
            <span>Logout</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header ref={headerRef} className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <h1 className="text-2xl font-bold text-purple-600">UPKRAFT</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input 
                placeholder="Q Search here" 
                className="pl-10 w-80 bg-gray-100 border-none"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <MessageCircle size={20} />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell size={20} />
            </Button>
            <div className="flex items-center space-x-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src="/placeholder-avatar.jpg" />
                <AvatarFallback>SW</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">Sherry Wolf Tutor</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main ref={contentRef} className="flex-1 p-6 space-y-6">
          {/* Top Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <Card className="animate-card">
              <CardHeader>
                <CardTitle>Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="/placeholder-avatar.jpg" />
                    <AvatarFallback className="bg-yellow-100 text-yellow-800">SW</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">Sherry Wolf</h3>
                    <p className="text-gray-600">Piano Tutor</p>
                    <div className="flex space-x-4 mt-2">
                      <div className="flex items-center space-x-1">
                        <User size={16} className="text-purple-600" />
                        <span className="text-sm">30 Students</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <CourseIcon size={16} className="text-purple-600" />
                        <span className="text-sm">6 Course</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Award size={16} className="text-purple-600" />
                        <span className="text-sm">3 Reward</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <div className="lg:col-span-2 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="animate-card">
                  <CardContent className="p-4">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-purple-600">30</h3>
                      <p className="text-sm text-gray-600">Total Active Students</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="animate-card">
                  <CardContent className="p-4">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-green-600">80%</h3>
                      <p className="text-sm text-gray-600">Tutor CSAT Score</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="animate-card">
                  <CardContent className="p-4">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-orange-600">15%</h3>
                      <p className="text-sm text-gray-600">Assignment Completion Rate</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Middle Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upcoming Lessons */}
            <Card className="lg:col-span-2 animate-card">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Upcoming Lessons</CardTitle>
                <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                  <Eye size={16} />
                  <span>View All</span>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                                                        {upcomingLessons.map((lesson, index) => (
                     <div key={`lesson-${index}`} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-sm font-medium">{lesson.date}</p>
                          <p className="text-xs text-gray-500">{lesson.time}</p>
                        </div>
                        <div>
                          <p className="font-medium">{lesson.course}</p>
                          <p className="text-sm text-gray-600">{lesson.students}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Refer and Earn */}
            <Card className="animate-card bg-gradient-to-br from-purple-50 to-yellow-50">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-yellow-200 rounded-full mx-auto flex items-center justify-center">
                    <Users size={32} className="text-yellow-600" />
                  </div>
                  <div className="bg-purple-600 text-white p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2">Refer and Earn</h3>
                    <p className="text-sm opacity-90">Invite friends and earn exclusive rewards for every successful referral!</p>
                  </div>
                  <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                    Refer Now <ArrowRight size={16} className="ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Performance Gauges */}
            <div className="space-y-4">
              <Card className="animate-card">
                <CardHeader>
                  <CardTitle>Overall Course Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="relative w-32 h-32 mx-auto">
                      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                        <circle
                          cx="60"
                          cy="60"
                          r="54"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="8"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="54"
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="8"
                          strokeDasharray="339.292"
                          strokeDashoffset="101.788"
                          className="gauge-animate"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold">7.6/10</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="animate-card">
                <CardHeader>
                  <CardTitle>Overall Student Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="relative w-32 h-32 mx-auto">
                      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                        <circle
                          cx="60"
                          cy="60"
                          r="54"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="8"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="54"
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="8"
                          strokeDasharray="339.292"
                          strokeDashoffset="118.752"
                          className="gauge-animate"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold">6.6/10</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Feedback Pending */}
            <Card className="animate-card">
              <CardHeader>
                <CardTitle>Feedback Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="relative w-32 h-32 mx-auto">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="8"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="8"
                        strokeDasharray="339.292"
                        strokeDashoffset="305.363"
                        className="gauge-animate"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-2xl font-bold">12</p>
                        <p className="text-sm text-gray-600">Feedback Pending</p>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    Give Feedback <ArrowRight size={16} className="ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
