import React, { useState } from 'react';
import { Logo } from './Logo';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  GraduationCap, 
  Award, 
  Briefcase, 
  HelpCircle,
  DollarSign,
  Search,
  Bell,
  Plus,
  TrendingUp,
  Users,
  BookOpen,
  MessageSquare,
  ThumbsUp,
  Calendar,
  Settings,
  LogOut,
  Sparkles,
  Target,
  Trophy,
  Zap,
  UserPlus,
  UserCheck,
  Mail,
  MapPin,
  Linkedin,
  Github,
  ExternalLink,
  Code,
  Send,
  Filter
} from 'lucide-react';

interface StudentDashboardProps {
  onLogout: () => void;
}

export const StudentDashboard = ({ onLogout }: StudentDashboardProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('questions');

  // Mock data
  const studentStats = {
    points: 1250,
    questionsAsked: 23,
    questionsAnswered: 47,
    rank: 'Gold',
    cashEarned: 85.50
  };

  const recentQuestions = [
    {
      id: 1,
      title: "How to implement binary search tree in Python?",
      subject: "Computer Science",
      askedBy: "John Doe",
      askedByAvatar: "",
      timeAgo: "2 hours ago",
      answers: 5,
      likes: 12,
      status: "answered"
    },
    {
      id: 2,
      title: "Explain the concept of derivatives in calculus",
      subject: "Mathematics",
      askedBy: "Sarah Smith",
      askedByAvatar: "",
      timeAgo: "4 hours ago",
      answers: 3,
      likes: 8,
      status: "open"
    },
    {
      id: 3,
      title: "What are the laws of thermodynamics?",
      subject: "Physics",
      askedBy: "Mike Johnson",
      askedByAvatar: "",
      timeAgo: "1 day ago",
      answers: 7,
      likes: 15,
      status: "answered"
    },
    {
      id: 4,
      title: "How does DNA replication work?",
      subject: "Biology",
      askedBy: "Emma Wilson",
      askedByAvatar: "",
      timeAgo: "2 days ago",
      answers: 4,
      likes: 10,
      status: "open"
    }
  ];

  const projects = [
    {
      id: 1,
      title: "AI-Powered Student Management System",
      team: "4 members",
      progress: 65,
      deadline: "Dec 15, 2025",
      tags: ["Machine Learning", "Web Dev"]
    },
    {
      id: 2,
      title: "Blockchain-based Certificate Verification",
      team: "3 members",
      progress: 40,
      deadline: "Jan 20, 2026",
      tags: ["Blockchain", "Security"]
    },
    {
      id: 3,
      title: "IoT Smart Campus Solution",
      team: "5 members",
      progress: 80,
      deadline: "Nov 30, 2025",
      tags: ["IoT", "Hardware"]
    }
  ];

  const topContributors = [
    { name: "Alice Brown", points: 2500, avatar: "", rank: 1 },
    { name: "David Lee", points: 2200, avatar: "", rank: 2 },
    { name: "Emma Davis", points: 1800, avatar: "", rank: 3 },
    { name: "You", points: 1250, avatar: "", rank: 8 }
  ];

  // New mock data for connections
  const suggestedConnections = [
    {
      id: 1,
      name: "Alex Johnson",
      university: "MIT",
      major: "Computer Science",
      year: "3rd Year",
      connections: 245,
      avatar: "",
      skills: ["Python", "React", "Machine Learning"],
      bio: "Passionate about AI and full-stack development",
      isConnected: false
    },
    {
      id: 2,
      name: "Sarah Chen",
      university: "Stanford University",
      major: "Data Science",
      year: "2nd Year",
      connections: 180,
      avatar: "",
      skills: ["Data Analysis", "R", "SQL"],
      bio: "Data enthusiast looking to collaborate on projects",
      isConnected: false
    },
    {
      id: 3,
      name: "Marcus Williams",
      university: "Harvard University",
      major: "Software Engineering",
      year: "4th Year",
      connections: 320,
      avatar: "",
      skills: ["Java", "Spring Boot", "AWS"],
      bio: "Backend developer and cloud computing expert",
      isConnected: true
    },
    {
      id: 4,
      name: "Priya Patel",
      university: "UC Berkeley",
      major: "Artificial Intelligence",
      year: "3rd Year",
      connections: 290,
      avatar: "",
      skills: ["TensorFlow", "PyTorch", "NLP"],
      bio: "AI researcher interested in NLP and computer vision",
      isConnected: false
    },
    {
      id: 5,
      name: "James Kim",
      university: "Carnegie Mellon",
      major: "Robotics",
      year: "4th Year",
      connections: 210,
      avatar: "",
      skills: ["ROS", "C++", "Computer Vision"],
      bio: "Robotics engineer working on autonomous systems",
      isConnected: true
    }
  ];

  const availableProjects = [
    {
      id: 1,
      title: "E-Learning Platform with Gamification",
      description: "Building an interactive learning platform with game mechanics to increase student engagement",
      owner: "Sarah Chen",
      university: "Stanford University",
      teamSize: "3/5",
      lookingFor: ["Frontend Developer", "UI/UX Designer"],
      technologies: ["React", "Node.js", "MongoDB"],
      difficulty: "Intermediate",
      duration: "3 months",
      applications: 12,
      isApplied: false
    },
    {
      id: 2,
      title: "Sustainable Campus App",
      description: "IoT-based solution to monitor and reduce energy consumption across campus buildings",
      owner: "Marcus Williams",
      university: "Harvard University",
      teamSize: "4/6",
      lookingFor: ["IoT Developer", "Mobile Developer"],
      technologies: ["Arduino", "Flutter", "Firebase"],
      difficulty: "Advanced",
      duration: "4 months",
      applications: 8,
      isApplied: false
    },
    {
      id: 3,
      title: "AI Study Buddy Chatbot",
      description: "Intelligent chatbot that helps students with homework and exam preparation using NLP",
      owner: "Priya Patel",
      university: "UC Berkeley",
      teamSize: "2/4",
      lookingFor: ["ML Engineer", "Backend Developer"],
      technologies: ["Python", "TensorFlow", "FastAPI"],
      difficulty: "Advanced",
      duration: "2 months",
      applications: 15,
      isApplied: true
    },
    {
      id: 4,
      title: "Student Marketplace Platform",
      description: "Peer-to-peer marketplace for students to buy, sell, and exchange textbooks and supplies",
      owner: "Alex Johnson",
      university: "MIT",
      teamSize: "3/5",
      lookingFor: ["Full-stack Developer", "Product Manager"],
      technologies: ["Next.js", "PostgreSQL", "Stripe"],
      difficulty: "Intermediate",
      duration: "3 months",
      applications: 20,
      isApplied: false
    },
    {
      id: 5,
      title: "Virtual Lab Simulator",
      description: "VR-based chemistry lab simulator for safe and accessible experiments",
      owner: "James Kim",
      university: "Carnegie Mellon",
      teamSize: "5/7",
      lookingFor: ["VR Developer", "3D Artist"],
      technologies: ["Unity", "C#", "Oculus SDK"],
      difficulty: "Advanced",
      duration: "5 months",
      applications: 10,
      isApplied: false
    }
  ];

  const [connections, setConnections] = useState(suggestedConnections);
  const [projectsList, setProjectsList] = useState(availableProjects);

  const handleConnect = (id: number) => {
    setConnections(connections.map(conn => 
      conn.id === id ? { ...conn, isConnected: !conn.isConnected } : conn
    ));
  };

  const handleApplyProject = (id: number) => {
    setProjectsList(projectsList.map(proj => 
      proj.id === id ? { ...proj, isApplied: !proj.isApplied, applications: proj.isApplied ? proj.applications - 1 : proj.applications + 1 } : proj
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#8B5CF6]/15 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Logo />
            
            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-8">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search questions, projects, or users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background/50 border-[#8B5CF6]/30 focus:border-[#8B5CF6] text-white placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-[#8B5CF6] relative"
              >
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#8B5CF6] rounded-full"></span>
              </Button>
              
              <div className="flex items-center gap-3 pl-4 border-l border-border/50">
                <div className="text-right">
                  <p className="text-sm text-white">Student User</p>
                  <p className="text-xs text-[#8B5CF6]">{studentStats.points} points</p>
                </div>
                <Avatar className="border-2 border-[#8B5CF6]/50">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-[#8B5CF6]/20 text-[#8B5CF6]">SU</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-6">
            {/* Stats Card */}
            <Card className="bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border-[#8B5CF6]/30 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <Trophy size={20} className="text-[#8B5CF6]" />
                  Your Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Rank</span>
                  <Badge className="bg-[#8B5CF6] text-white">{studentStats.rank}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Total Points</span>
                  <span className="text-white font-bold">{studentStats.points}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Cash Earned</span>
                  <span className="text-[#8B5CF6] font-bold">${studentStats.cashEarned}</span>
                </div>
                <div className="pt-3 border-t border-border/30">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Asked: {studentStats.questionsAsked}</span>
                    <span className="text-muted-foreground">Answered: {studentStats.questionsAnswered}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-card/50 border-[#8B5CF6]/20 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start bg-[#8B5CF6] hover:bg-[#7c3aed] text-white">
                  <Plus size={18} className="mr-2" />
                  Ask Question
                </Button>
                <Button variant="outline" className="w-full justify-start border-[#8B5CF6]/30 text-white hover:bg-[#8B5CF6]/10">
                  <Briefcase size={18} className="mr-2" />
                  Find Project
                </Button>
                <Button variant="outline" className="w-full justify-start border-[#8B5CF6]/30 text-white hover:bg-[#8B5CF6]/10">
                  <Users size={18} className="mr-2" />
                  Study Groups
                </Button>
              </CardContent>
            </Card>

            {/* Top Contributors */}
            <Card className="bg-card/50 border-[#8B5CF6]/20 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <TrendingUp size={16} className="text-[#8B5CF6]" />
                  Top Contributors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {topContributors.map((contributor, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        contributor.rank <= 3 ? 'bg-[#8B5CF6] text-white' : 'bg-muted text-muted-foreground'
                      }`}>
                        {contributor.rank}
                      </div>
                      <span className={`text-sm ${contributor.name === 'You' ? 'text-[#8B5CF6] font-bold' : 'text-white'}`}>
                        {contributor.name}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">{contributor.points}p</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Navigation Links */}
            <Card className="bg-card/50 border-[#8B5CF6]/20 backdrop-blur-sm">
              <CardContent className="p-3 space-y-1">
                <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/10">
                  <Settings size={18} className="mr-2" />
                  Settings
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-muted-foreground hover:text-red-500 hover:bg-red-500/10"
                  onClick={onLogout}
                >
                  <LogOut size={18} className="mr-2" />
                  Logout
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9 space-y-6">
            {/* Welcome Banner */}
            <Card className="relative bg-gradient-to-br from-[#8B5CF6]/30 via-[#8B5CF6]/20 to-[#A855F7]/30 border-[#8B5CF6]/40 backdrop-blur-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/10 to-transparent"></div>
              <CardContent className="relative p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                      Welcome back, Student! 
                      <Sparkles size={24} className="text-[#8B5CF6] animate-pulse" />
                    </h2>
                    <p className="text-muted-foreground">
                      You're doing great! Keep learning and earning rewards.
                    </p>
                  </div>
                  <GraduationCap size={64} className="text-[#8B5CF6]/50" />
                </div>
              </CardContent>
            </Card>

            {/* Tabs Navigation */}
            <Tabs defaultValue="questions" className="space-y-6" onValueChange={setActiveTab}>
              <TabsList className="bg-card/50 border border-[#8B5CF6]/20">
                <TabsTrigger value="questions" className="data-[state=active]:bg-[#8B5CF6] data-[state=active]:text-white">
                  <HelpCircle size={16} className="mr-2" />
                  Questions
                </TabsTrigger>
                <TabsTrigger value="projects" className="data-[state=active]:bg-[#8B5CF6] data-[state=active]:text-white">
                  <Briefcase size={16} className="mr-2" />
                  Projects
                </TabsTrigger>
                <TabsTrigger value="network" className="data-[state=active]:bg-[#8B5CF6] data-[state=active]:text-white">
                  <Users size={16} className="mr-2" />
                  Network
                </TabsTrigger>
                <TabsTrigger value="rewards" className="data-[state=active]:bg-[#8B5CF6] data-[state=active]:text-white">
                  <Award size={16} className="mr-2" />
                  Rewards
                </TabsTrigger>
              </TabsList>

              {/* Questions Tab */}
              <TabsContent value="questions" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-white">Recent Questions</h3>
                  <Button size="sm" className="bg-[#8B5CF6] hover:bg-[#7c3aed] text-white">
                    <Plus size={16} className="mr-2" />
                    Ask Question
                  </Button>
                </div>

                {recentQuestions.map((question) => (
                  <Card key={question.id} className="bg-card/50 border-[#8B5CF6]/20 backdrop-blur-sm hover:border-[#8B5CF6]/40 transition-all duration-300 cursor-pointer group">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="text-lg text-white font-medium mb-2 group-hover:text-[#8B5CF6] transition-colors">
                            {question.title}
                          </h4>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <Badge variant="outline" className="border-[#8B5CF6]/50 text-[#8B5CF6]">
                              {question.subject}
                            </Badge>
                            <span>Asked by {question.askedBy}</span>
                            <span>•</span>
                            <span>{question.timeAgo}</span>
                          </div>
                        </div>
                        <Badge className={
                          question.status === 'answered' 
                            ? 'bg-green-500/20 text-green-400 border-green-500/50' 
                            : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
                        }>
                          {question.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MessageSquare size={16} />
                          <span>{question.answers} answers</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ThumbsUp size={16} />
                          <span>{question.likes} likes</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              {/* Network Tab - NEW */}
              <TabsContent value="network" className="space-y-6">
                {/* Network Stats */}
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border-[#8B5CF6]/30">
                    <CardContent className="p-6 text-center">
                      <Users size={32} className="mx-auto text-[#8B5CF6] mb-3" />
                      <h4 className="text-2xl font-bold text-white mb-1">156</h4>
                      <p className="text-sm text-muted-foreground">Connections</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border-[#8B5CF6]/30">
                    <CardContent className="p-6 text-center">
                      <UserPlus size={32} className="mx-auto text-[#8B5CF6] mb-3" />
                      <h4 className="text-2xl font-bold text-white mb-1">23</h4>
                      <p className="text-sm text-muted-foreground">Pending Requests</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border-[#8B5CF6]/30">
                    <CardContent className="p-6 text-center">
                      <TrendingUp size={32} className="mx-auto text-[#8B5CF6] mb-3" />
                      <h4 className="text-2xl font-bold text-white mb-1">+45</h4>
                      <p className="text-sm text-muted-foreground">This Month</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Search and Filter */}
                <Card className="bg-card/50 border-[#8B5CF6]/20 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="flex-1 relative">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="Search students by name, university, or skills..."
                          className="pl-10 bg-background/50 border-[#8B5CF6]/30 focus:border-[#8B5CF6] text-white"
                        />
                      </div>
                      <Button variant="outline" className="border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/10">
                        <Filter size={18} className="mr-2" />
                        Filters
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Suggested Connections */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">People You May Know</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {connections.map((student) => (
                      <Card key={student.id} className="bg-card/50 border-[#8B5CF6]/20 backdrop-blur-sm hover:border-[#8B5CF6]/40 transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <Avatar className="w-16 h-16 border-2 border-[#8B5CF6]/30">
                              <AvatarImage src={student.avatar} />
                              <AvatarFallback className="bg-[#8B5CF6]/20 text-[#8B5CF6] text-lg">
                                {student.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            
                            <div className="flex-1">
                              <h4 className="text-lg font-bold text-white mb-1">{student.name}</h4>
                              <p className="text-sm text-muted-foreground mb-2">
                                {student.major} • {student.year}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                                <MapPin size={12} />
                                <span>{student.university}</span>
                              </div>
                              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                {student.bio}
                              </p>
                              
                              {/* Skills */}
                              <div className="flex flex-wrap gap-2 mb-4">
                                {student.skills.slice(0, 3).map((skill, index) => (
                                  <Badge key={index} variant="outline" className="border-[#8B5CF6]/30 text-[#8B5CF6] text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>

                              {/* Connection Info */}
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">
                                  {student.connections} connections
                                </span>
                                
                                {student.isConnected ? (
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    className="border-[#8B5CF6]/50 text-[#8B5CF6] hover:bg-[#8B5CF6]/10"
                                    onClick={() => handleConnect(student.id)}
                                  >
                                    <UserCheck size={16} className="mr-2" />
                                    Connected
                                  </Button>
                                ) : (
                                  <Button 
                                    size="sm" 
                                    className="bg-[#8B5CF6] hover:bg-[#7c3aed] text-white"
                                    onClick={() => handleConnect(student.id)}
                                  >
                                    <UserPlus size={16} className="mr-2" />
                                    Connect
                                  </Button>
                                )}
                              </div>

                              {/* Quick Actions */}
                              <div className="flex gap-2 mt-3 pt-3 border-t border-border/30">
                                <Button size="sm" variant="ghost" className="flex-1 text-muted-foreground hover:text-[#8B5CF6]">
                                  <Mail size={14} className="mr-1" />
                                  Message
                                </Button>
                                <Button size="sm" variant="ghost" className="flex-1 text-muted-foreground hover:text-[#8B5CF6]">
                                  <ExternalLink size={14} className="mr-1" />
                                  Profile
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Projects Tab - Enhanced */}
              <TabsContent value="projects" className="space-y-6">
                {/* Project Stats */}
                <div className="grid md:grid-cols-4 gap-4">
                  <Card className="bg-card/50 border-[#8B5CF6]/20">
                    <CardContent className="p-4 text-center">
                      <Briefcase size={24} className="mx-auto text-[#8B5CF6] mb-2" />
                      <h4 className="text-xl font-bold text-white mb-1">3</h4>
                      <p className="text-xs text-muted-foreground">Active Projects</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-card/50 border-[#8B5CF6]/20">
                    <CardContent className="p-4 text-center">
                      <Users size={24} className="mx-auto text-[#8B5CF6] mb-2" />
                      <h4 className="text-xl font-bold text-white mb-1">12</h4>
                      <p className="text-xs text-muted-foreground">Team Members</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-card/50 border-[#8B5CF6]/20">
                    <CardContent className="p-4 text-center">
                      <Trophy size={24} className="mx-auto text-[#8B5CF6] mb-2" />
                      <h4 className="text-xl font-bold text-white mb-1">7</h4>
                      <p className="text-xs text-muted-foreground">Completed</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-card/50 border-[#8B5CF6]/20">
                    <CardContent className="p-4 text-center">
                      <Target size={24} className="mx-auto text-[#8B5CF6] mb-2" />
                      <h4 className="text-xl font-bold text-white mb-1">5</h4>
                      <p className="text-xs text-muted-foreground">Applications Sent</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-white">Discover Projects</h3>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/10">
                      My Projects
                    </Button>
                    <Button size="sm" className="bg-[#8B5CF6] hover:bg-[#7c3aed] text-white">
                      <Plus size={16} className="mr-2" />
                      Create Project
                    </Button>
                  </div>
                </div>

                {/* Available Projects */}
                <div className="space-y-4">
                  {projectsList.map((project) => (
                    <Card key={project.id} className="bg-card/50 border-[#8B5CF6]/20 backdrop-blur-sm hover:border-[#8B5CF6]/40 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-[#8B5CF6]/30 to-[#8B5CF6]/10 rounded-lg flex items-center justify-center">
                                <Code size={24} className="text-[#8B5CF6]" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-lg font-bold text-white mb-2">{project.title}</h4>
                                <p className="text-sm text-muted-foreground mb-3">
                                  {project.description}
                                </p>
                              </div>
                            </div>

                            {/* Project Info */}
                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm">
                                  <Users size={14} className="text-[#8B5CF6]" />
                                  <span className="text-muted-foreground">Team:</span>
                                  <span className="text-white">{project.teamSize}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <Calendar size={14} className="text-[#8B5CF6]" />
                                  <span className="text-muted-foreground">Duration:</span>
                                  <span className="text-white">{project.duration}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <Target size={14} className="text-[#8B5CF6]" />
                                  <span className="text-muted-foreground">Level:</span>
                                  <Badge className={
                                    project.difficulty === 'Advanced' 
                                      ? 'bg-red-500/20 text-red-400 border-red-500/50' 
                                      : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
                                  }>
                                    {project.difficulty}
                                  </Badge>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm">
                                  <GraduationCap size={14} className="text-[#8B5CF6]" />
                                  <span className="text-muted-foreground">Led by:</span>
                                  <span className="text-white">{project.owner}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <MapPin size={14} className="text-[#8B5CF6]" />
                                  <span className="text-white text-xs">{project.university}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <UserPlus size={14} className="text-[#8B5CF6]" />
                                  <span className="text-muted-foreground">{project.applications} applicants</span>
                                </div>
                              </div>
                            </div>

                            {/* Looking For */}
                            <div className="mb-4">
                              <p className="text-sm text-muted-foreground mb-2">Looking for:</p>
                              <div className="flex flex-wrap gap-2">
                                {project.lookingFor.map((role, index) => (
                                  <Badge key={index} className="bg-[#8B5CF6]/20 text-[#8B5CF6] border-[#8B5CF6]/50">
                                    {role}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {/* Technologies */}
                            <div className="mb-4">
                              <p className="text-sm text-muted-foreground mb-2">Tech Stack:</p>
                              <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech, index) => (
                                  <Badge key={index} variant="outline" className="border-[#8B5CF6]/30 text-[#8B5CF6] text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3">
                              {project.isApplied ? (
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="border-green-500/50 text-green-400 hover:bg-green-500/10"
                                  onClick={() => handleApplyProject(project.id)}
                                >
                                  <UserCheck size={16} className="mr-2" />
                                  Application Sent
                                </Button>
                              ) : (
                                <Button 
                                  size="sm" 
                                  className="bg-[#8B5CF6] hover:bg-[#7c3aed] text-white"
                                  onClick={() => handleApplyProject(project.id)}
                                >
                                  <Send size={16} className="mr-2" />
                                  Apply to Join
                                </Button>
                              )}
                              <Button size="sm" variant="outline" className="border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/10 text-white">
                                <ExternalLink size={16} className="mr-2" />
                                View Details
                              </Button>
                              <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-[#8B5CF6]">
                                <Mail size={16} className="mr-2" />
                                Contact Owner
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Rewards Tab */}
              <TabsContent value="rewards" className="space-y-4">
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border-[#8B5CF6]/30">
                    <CardContent className="p-6 text-center">
                      <DollarSign size={32} className="mx-auto text-[#8B5CF6] mb-3" />
                      <h4 className="text-2xl font-bold text-white mb-1">${studentStats.cashEarned}</h4>
                      <p className="text-sm text-muted-foreground">Total Earnings</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border-[#8B5CF6]/30">
                    <CardContent className="p-6 text-center">
                      <Zap size={32} className="mx-auto text-[#8B5CF6] mb-3" />
                      <h4 className="text-2xl font-bold text-white mb-1">{studentStats.points}</h4>
                      <p className="text-sm text-muted-foreground">Total Points</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border-[#8B5CF6]/30">
                    <CardContent className="p-6 text-center">
                      <Trophy size={32} className="mx-auto text-[#8B5CF6] mb-3" />
                      <h4 className="text-2xl font-bold text-white mb-1">{studentStats.rank}</h4>
                      <p className="text-sm text-muted-foreground">Current Rank</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-card/50 border-[#8B5CF6]/20 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Redemption Options</CardTitle>
                    <CardDescription>Exchange your points for rewards</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Card className="border-[#8B5CF6]/20 bg-card/30">
                        <CardContent className="p-4">
                          <h5 className="text-white font-medium mb-2">$10 Cash Reward</h5>
                          <p className="text-sm text-muted-foreground mb-3">500 points required</p>
                          <Button className="w-full bg-[#8B5CF6] hover:bg-[#7c3aed] text-white">
                            Redeem
                          </Button>
                        </CardContent>
                      </Card>
                      
                      <Card className="border-[#8B5CF6]/20 bg-card/30">
                        <CardContent className="p-4">
                          <h5 className="text-white font-medium mb-2">$25 Cash Reward</h5>
                          <p className="text-sm text-muted-foreground mb-3">1200 points required</p>
                          <Button className="w-full bg-[#8B5CF6] hover:bg-[#7c3aed] text-white">
                            Redeem
                          </Button>
                        </CardContent>
                      </Card>
                      
                      <Card className="border-[#8B5CF6]/20 bg-card/30">
                        <CardContent className="p-4">
                          <h5 className="text-white font-medium mb-2">$50 Cash Reward</h5>
                          <p className="text-sm text-muted-foreground mb-3">2500 points required</p>
                          <Button className="w-full border-[#8B5CF6]/50 text-muted-foreground" variant="outline" disabled>
                            Not Enough Points
                          </Button>
                        </CardContent>
                      </Card>
                      
                      <Card className="border-[#8B5CF6]/20 bg-card/30">
                        <CardContent className="p-4">
                          <h5 className="text-white font-medium mb-2">$100 Cash Reward</h5>
                          <p className="text-sm text-muted-foreground mb-3">5000 points required</p>
                          <Button className="w-full border-[#8B5CF6]/50 text-muted-foreground" variant="outline" disabled>
                            Not Enough Points
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </div>
  );
};