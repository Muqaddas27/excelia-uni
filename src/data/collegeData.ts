export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Departments', path: '/departments' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Faculty', path: '/faculty' },
  { name: 'Events', path: '/events' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export const departments = [
  {
    id: 1,
    name: 'Computer Science',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    description: 'Master the digital frontier with cutting-edge courses in AI, Cybersecurity, and Software Engineering.',
    courses: ['B.Tech CS', 'M.Tech AI', 'Cybersecurity Cert'],
    hod: 'Dr. James Okafor',
    hodImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    color: 'bg-blue-500'
  },
  {
    id: 2,
    name: 'Business Administration',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    description: 'Shape the future of global commerce with our world-class management and entrepreneurship programs.',
    courses: ['MBA', 'BBA', 'Digital Marketing'],
    hod: 'Dr. Linda Santiago',
    hodImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    color: 'bg-emerald-500'
  },
  {
    id: 3,
    name: 'Engineering',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
    description: 'Build the world of tomorrow with innovative engineering solutions and hands-on laboratory experience.',
    courses: ['Robotics', 'Civil', 'Electrical'],
    hod: 'Dr. Robert Nakamura',
    hodImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    color: 'bg-orange-500'
  },
  {
    id: 4,
    name: 'Arts and Humanities',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800',
    description: 'Explore the depths of human expression through literature, fine arts, and philosophical inquiry.',
    courses: ['English Lit', 'Fine Arts', 'Philosophy'],
    hod: 'Dr. Claire Fontaine',
    hodImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    color: 'bg-purple-500'
  },
  {
    id: 5,
    name: 'Social Sciences',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
    description: 'Understand and influence human behavior and societal structures to create a more equitable world.',
    courses: ['Psychology', 'Sociology', 'Political Science'],
    hod: 'Dr. Priya Mehta',
    hodImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    color: 'bg-rose-500'
  }
];

export const faculty = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    position: 'Professor',
    department: 'Computer Science',
    qualification: 'Ph.D. in Machine Learning',
    email: 'sarah.j@excelia.edu',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 2,
    name: 'Prof. Michael Chen',
    position: 'Associate Professor',
    department: 'Business Administration',
    qualification: 'MBA, Ph.D. in Finance',
    email: 'm.chen@excelia.edu',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 3,
    name: 'Dr. Emily Brown',
    position: 'Head of Department',
    department: 'Engineering',
    qualification: 'Ph.D. in Structural Engineering',
    email: 'e.brown@excelia.edu',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 4,
    name: 'Dr. David Wilson',
    position: 'Assistant Professor',
    department: 'Arts and Humanities',
    qualification: 'Ph.D. in Philosophy',
    email: 'd.wilson@excelia.edu',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 5,
    name: 'Prof. James Anderson',
    position: 'Professor',
    department: 'Computer Science',
    qualification: 'Ph.D. in Cybersecurity',
    email: 'j.anderson@excelia.edu',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 6,
    name: 'Dr. Lisa Ray',
    position: 'Associate Professor',
    department: 'Social Sciences',
    qualification: 'Ph.D. in Psychology',
    email: 'l.ray@excelia.edu',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 7,
    name: 'Dr. Robert Taylor',
    position: 'Professor',
    department: 'Engineering',
    qualification: 'Ph.D. in Robotics',
    email: 'r.taylor@excelia.edu',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 8,
    name: 'Prof. Sophia Martinez',
    position: 'Assistant Professor',
    department: 'Business Administration',
    qualification: 'Ph.D. in Marketing',
    email: 's.martinez@excelia.edu',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 9,
    name: 'Dr. Marcus Aurelius',
    position: 'Professor',
    department: 'Arts and Humanities',
    qualification: 'Ph.D. in Classical Studies',
    email: 'm.aurelius@excelia.edu',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 10,
    name: 'Dr. Ada Lovelace',
    position: 'Associate Professor',
    department: 'Computer Science',
    qualification: 'Ph.D. in Computational Theory',
    email: 'a.lovelace@excelia.edu',
    image: 'https://images.unsplash.com/photo-1598550874175-4d0fe4a2c90b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 11,
    name: 'Prof. Victor Petrov',
    position: 'Professor',
    department: 'Engineering',
    qualification: 'Ph.D. in Electrical Engineering',
    email: 'n.tesla@excelia.edu',
    image: 'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 12,
    name: 'Dr. Marie Curie',
    position: 'Professor',
    department: 'Engineering',
    qualification: 'Ph.D. in Nuclear Physics',
    email: 'm.curie@excelia.edu',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400'
  }
];

export const president = {
  name: 'Dr. Victoria Sterling',
  role: 'President of Excelia University',
  image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400',
  quote: "At Excelia, we believe that every student has the potential to make a significant impact on the world. Our role is to provide the environment, tools, and guidance to turn that potential into reality."
};

export const events = [
  {
    id: 1,
    title: 'Annual Tech Symposium',
    date: 'March 25, 2026',
    time: '9:00 AM – 5:00 PM',
    location: 'Innovation Hub, Building A',
    description: 'Join us for a day of innovation, featuring guest speakers from Silicon Valley and student project showcases.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    title: 'Global Business Summit',
    date: 'April 10, 2026',
    time: '10:00 AM – 6:00 PM',
    location: 'Conference Center, Hall 2',
    description: 'A gathering of industry leaders and aspiring entrepreneurs to discuss the future of global trade and sustainability.',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: 'Cultural Fest 2026',
    date: 'May 05, 2026',
    time: '11:00 AM – 8:00 PM',
    location: 'Open Amphitheater, Main Campus',
    description: 'Celebrate our diverse community with music, dance, and culinary delights from around the world.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    title: 'Research & Innovation Expo',
    date: 'April 22, 2026',
    time: '9:30 AM – 4:30 PM',
    location: 'Research Block, Floor 3',
    description: 'Explore cutting-edge research projects from our departments. Network with faculty members and discover opportunities for collaboration.',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    title: 'Annual Sports Championship',
    date: 'May 20, 2026',
    time: '8:00 AM – 6:00 PM',
    location: 'University Sports Complex',
    description: 'Join us for an exciting day of inter-collegiate sports competitions featuring basketball, volleyball, soccer, and athletics.',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 6,
    title: 'Career Fair 2026',
    date: 'June 15, 2026',
    time: '10:00 AM – 5:00 PM',
    location: 'Main Auditorium & Foyer',
    description: 'Connect with top employers and explore job opportunities. Meet recruiters from multinational companies and startups.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 7,
    title: 'Graduation Ceremony 2026',
    date: 'June 30, 2026',
    time: '10:00 AM – 1:00 PM',
    location: 'Grand Convocation Hall',
    description: 'Celebrate the achievements of our graduating class. Join families and friends for an unforgettable commencement ceremony.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800'
  }
];

export const galleryImages = [
  // Campus (6)
  { id: 1, url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800', title: 'Main University Hall', category: 'Campus' },
  { id: 2, url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800', title: 'Campus Social Hub', category: 'Campus' },
  { id: 3, url: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80&w=800', title: 'Sports Complex', category: 'Campus' },
  { id: 4, url: 'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=800', title: 'Modern Campus Library', category: 'Campus' },
  { id: 5, url: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&q=80&w=800', title: 'Evening Campus', category: 'Campus' },
  { id: 6, url: 'https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&q=80&w=800', title: 'Campus Garden', category: 'Campus' },
  
  // Events (6)
  { id: 7, url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800', title: 'Graduation Day', category: 'Events' },
  { id: 8, url: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=800', title: 'Annual Fest', category: 'Events' },
  { id: 9, url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800', title: 'Tech Symposium', category: 'Events' },
  { id: 10, url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800', title: 'Business Summit', category: 'Events' },
  { id: 11, url: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800', title: 'Music Night', category: 'Events' },
  { id: 12, url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800', title: 'Guest Lecture', category: 'Events' },

  // Student Life (6)
  { id: 13, url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800', title: 'Student Collaboration', category: 'Student Life' },
  { id: 14, url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800', title: 'Group Discussion', category: 'Student Life' },
  { id: 15, url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800', title: 'Cafeteria Moments', category: 'Student Life' },
  { id: 16, url: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&q=80&w=800', title: 'Study Group', category: 'Student Life' },
  { id: 17, url: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80&w=800', title: 'Campus Hangout', category: 'Student Life' },
  { id: 18, url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800', title: 'Team Project', category: 'Student Life' },

  // Facilities (6)
  { id: 19, url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800', title: 'Modern Campus Library', category: 'Facilities' },
  { id: 20, url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800', title: 'Research Laboratory', category: 'Facilities' },
  { id: 21, url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800', title: 'Art Studio', category: 'Facilities' },
  { id: 22, url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800', title: 'IT Center', category: 'Facilities' },
  { id: 23, url: 'https://images.unsplash.com/photo-1628259334105-2a3f0a8e0c65?auto=format&fit=crop&q=80&w=800', title: 'Engineering Lab', category: 'Facilities' },
  { id: 24, url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800', title: 'Auditorium', category: 'Facilities' },

  // Academics (6)
  { id: 25, url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800', title: 'Science Lecture', category: 'Academics' },
  { id: 26, url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800', title: 'Tech Workshop', category: 'Academics' },
  { id: 27, url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800', title: 'Library Study', category: 'Academics' },
  { id: 28, url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800', title: 'Exam Hall', category: 'Academics' },
  { id: 29, url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800', title: 'Seminar Room', category: 'Academics' },
  { id: 30, url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800', title: 'Classroom Discussion', category: 'Academics' },
  { id: 31, url: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&q=80&w=800', title: 'Campus Courtyard', category: 'Campus' },
  { id: 32, url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800', title: 'Graduation Ceremony', category: 'Events' },
  { id: 33, url: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800', title: 'Student Lounge', category: 'Student Life' },
  { id: 34, url: 'https://images.unsplash.com/photo-1532094349884-543559a55e83?auto=format&fit=crop&q=80&w=800', title: 'Advanced Lab', category: 'Facilities' },
  { id: 35, url: 'https://images.unsplash.com/photo-1546519638405-a2f265a6a3e0?auto=format&fit=crop&q=80&w=800', title: 'Lecture Hall', category: 'Academics' },
  { id: 36, url: 'https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&q=80&w=800', title: 'Main Plaza', category: 'Campus' },
  { id: 37, url: 'https://images.unsplash.com/photo-1528901166007-3784c7dd3653?auto=format&fit=crop&q=80&w=800', title: 'Workshop Session', category: 'Events' },
  { id: 38, url: 'https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?auto=format&fit=crop&q=80&w=800', title: 'Campus Walkway', category: 'Campus' }
];

export const stats = [
  { label: 'Students', value: 5000, suffix: '+', color: 'text-blue-600' },
  { label: 'Faculty', value: 350, suffix: '+', color: 'text-emerald-600' },
  { label: 'Departments', value: 12, suffix: '', color: 'text-orange-600' },
  { label: 'Awards', value: 45, suffix: '+', color: 'text-rose-600' }
];
