export const profile = {
  name: 'Bishesh Shahi',
  role: 'Aspiring Full-Stack Developer',
  email: 'bisheshshahi2001@gmail.com',
  github: 'https://github.com/bisheshshahi2001-png',
  location: 'Pulchowk, Lalitpur, Nepal',
  education: 'BSc CSIT · Ambition Guru College',
  experience: '6–8 months of hands-on coding experience',
  intro: "I'm a BSc CSIT student who enjoys turning ideas into useful web experiences. I'm currently strengthening my full-stack skills and looking for an internship where I can contribute to real projects, learn from a team, and grow as a developer.",
  about: "I’m a curious and motivated learner with a practical mindset. I enjoy understanding how things work, solving problems, and improving through feedback. I value clear communication, teamwork, and the opportunity to take responsibility for real-world tasks.",
}
export const skills = [
  { name: 'React', level: 85, group: 'Frontend', color: 'orange' },
  { name: 'Express.js', level: 85, group: 'Backend', color: 'blue' },
  { name: 'MongoDB & Mongoose', level: 85, group: 'Database', color: 'green' },
  { name: 'Python', level: 50, group: 'Programming', color: 'yellow' },
  { name: 'FastAPI', level: 50, group: 'Backend', color: 'purple' },
  { name: 'JavaScript', level: 80, group: 'Programming', color: 'yellow' },
  { name: 'HTML & CSS', level: 85, group: 'Frontend', color: 'pink' },
  { name: 'Tailwind CSS', level: 80, group: 'Frontend', color: 'cyan' },
]
export const projects = [
  {
    title: 'Todo Track', category: 'Full-stack application',
    description: 'A task manager with task creation, editing, completion, search and status filters. Built with a layered Express API and a responsive React interface.',
    stack: ['React', 'Tailwind CSS', 'Express.js', 'MongoDB', 'Mongoose'],
    github: 'https://github.com/bisheshshahi2001-png/todo-frontend-and-backend-',
    demo: '', image: '/todo-preview.svg',
    featured: true,
  },
  {
    title: 'MERNify – Music Streaming Platform', category: 'full-stack application',
    description: 'A Spotify-inspired music streaming platform built with MongoDB, Express.js, React, and Node.js. Features secure authentication, music uploads, playlists, favorites, artist accounts, and an interactive music player. ', stack: ["FULL MERN STACK"],
    github: "https://github.com/bisheshshahi2001-png/music-app",
    demo: 'https://music-app-1-0eqv.onrender.com/',
    image: '/music.png',
    featured: true
  }
]
