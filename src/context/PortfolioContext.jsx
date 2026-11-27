import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/client';

const DEFAULT_PROFILE = {
  name: 'Dixit Desai',
  shortName: 'Dixit',
  headline: 'Full Stack Developer',
  siteTitle: 'Dixit Desai | Full Stack Developer',
  careerStartDate: '2024-01-01',
  portraitUrl: 'https://res.cloudinary.com/dvappeqip/image/upload/v1795760174/Project-Portfolio/brand/portrait.png',
  logoFullUrl: 'https://res.cloudinary.com/dvappeqip/image/upload/v1795760175/Project-Portfolio/brand/logoFull.png',
  logoIconUrl: 'https://res.cloudinary.com/dvappeqip/image/upload/v1795760176/Project-Portfolio/brand/logoIcon.png',
  resumeUrl: '/Dixit_Resume.pdf',
  profileSummary:
    'I am a full-stack web and mobile developer with a passion for building dynamic, scalable applications across PHP Laravel, MERN stack, Python Django, Flutter, and React Native.',
  roles: [
    {
      title: 'PHP Laravel, CodeIgniter & MERN Stack Developer',
      description:
        'Transforming complex requirements into seamless, high-performance web applications using PHP Laravel, CodeIgniter, and the MERN stack.'
    },
    {
      title: 'Python Django Developer',
      description:
        'Engineering robust, scalable, and secure backend solutions powered by Python and the Django ecosystem.'
    },
    {
      title: 'React JS Developer',
      description:
        'Designing pixel-perfect, interactive, and responsive frontend experiences with React JS and modern UI libraries.'
    },
    {
      title: 'Flutter Mobile App Developer',
      description:
        'Building sleek, high-performance cross-platform mobile applications for Android and iOS using Flutter and Dart.'
    },
    {
      title: 'React Native Developer',
      description:
        'Creating fast, native-feeling Android and iOS mobile apps powered by React Native and JavaScript.'
    },
    {
      title: 'Full Stack Developer',
      description:
        'Mastering the complete development lifecycle from database design and backend APIs to polished frontend interfaces.'
    }
  ],
  contact: {
    email: 'desaidixit50@gmail.com',
    phone: '+91 9737080195',
    location: 'Nikol - Naroda Road, Ahmedabad City.'
  },
  socials: {
    facebook: 'https://www.facebook.com/dixit.desai.9822',
    instagram: 'https://www.instagram.com/dixit_official_0503/',
    linkedin: 'https://www.linkedin.com/in/dixit-desai-b636072a5/',
    github: 'https://github.com/DesaiDixit123'
  },
  education: [],
  certificates: [],
  hobbies: ['Chess', 'Cricket']
};

const DEFAULT_STATS = {
  display: {
    projectsCompleted: '50+',
    yearsExperience: '2.5+',
    happyClients: '40+',
    successRate: '99%',
    cupsOfCoffee: '1000+'
  },
  counts: {
    projects: 5,
    services: 6,
    skillCategories: 3,
    totalSkills: 18,
    experiences: 4,
    testimonials: 4,
    languages: 6,
    blogs: 0,
    inquiries: 0,
    unreadInquiries: 0
  }
};

const PortfolioContext = createContext({
  profile: DEFAULT_PROFILE,
  stats: DEFAULT_STATS,
  loading: false,
  refreshPortfolio: async () => {}
});

export const PortfolioProvider = ({ children }) => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [loading, setLoading] = useState(true);

  const refreshPortfolio = useCallback(async () => {
    try {
      const [profileRes, statsRes] = await Promise.all([
        api.get('/profile'),
        api.get('/stats/summary')
      ]);
      if (profileRes.data?.data) {
        setProfile((prev) => ({ ...prev, ...profileRes.data.data }));
        if (profileRes.data.data.siteTitle) {
          document.title = profileRes.data.data.siteTitle;
        }
      }
      if (statsRes.data?.data) {
        setStats(statsRes.data.data);
      }
    } catch (err) {
      console.warn('Using fallback portfolio profile/stats (backend unreachable):', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  return (
    <PortfolioContext.Provider value={{ profile, stats, loading, refreshPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
