export const categories = ['all', 'web', 'Robotics', ];

export const projectsData = [
  {
    id: 1,
    title: 'Line following robot',
    description: 'A robot that follows a line using sensors and actuators',
    longDesc:
      'An autonomous robot designed to follow a predefined line using optical sensors and motor control algorithms.',
    tech: ['Arduino', 'C++', 'Sensors', 'Actuators'],
    category: 'Robotics',
    featured: true,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 2,
    title: 'Portfolio Website',
    description: 'Personal developer portfolio',
    longDesc:
      'A multi-page React portfolio showcasing projects, skills, and experience with dark mode support and responsive design.',
    tech: ['React', 'CSS', 'JavaScript'],
    category: 'web',
    featured: true,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 3,
    title: 'Habit Tracker',
    description: 'Daily habit tracking app',
    longDesc:
      'A MERN-based habit tracker allowing users to create habits, track daily progress, and visualize streaks over time.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    category: 'web',
    featured: false,
    liveUrl: '#',
    githubUrl: '#'
  }
];