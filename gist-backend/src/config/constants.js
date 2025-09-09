/**
 * Application constants and mock data
 */

const MOCK_PROFILES = [
  {
    "id": "1",
    "name": "Lance Alonso (Social Media Influencer)",
    "confidenceScore": 95,
    "sources": [
      {
        "type": "Twitter",
        "url": "https://twitter.com/lancealonso",
        "snippet": "Digital creator and influencer with 50K+ followers. Sharing insights on tech, lifestyle, and entrepreneurship."
      },
      {
        "type": "Discord",
        "url": null,
        "snippet": "lancealonso#1234 - Active in tech communities and gaming servers"
      },
      {
        "type": "LinkedIn",
        "url": "https://linkedin.com/in/lancealonso1",
        "snippet": "Social Media Strategist at Big Corp | Content Creator | Digital Marketing Expert"
      },
      {
        "type": "Instagram",
        "url": "https://instagram.com/lancealonso",
        "snippet": "📱 Tech Reviews | ✈️ Travel | 🎮 Gaming | DM for collabs"
      }
    ]
  },
  {
    "id": "2",
    "name": "Lance Alonso (Developer)",
    "confidenceScore": 92,
    "sources": [
      {
        "type": "GitHub",
        "url": "https://github.com/lancealonso",
        "snippet": "Full-stack developer | React & Node.js enthusiast | 200+ repos | Contributing to open source projects"
      },
      {
        "type": "Email",
        "url": "mailto:lance@dev.com",
        "snippet": "Publicly listed contact email for development inquiries"
      },
      {
        "type": "Personal Website",
        "url": "https://lancealonso.dev",
        "snippet": "Portfolio showcasing web applications, mobile apps, and technical blog posts"
      },
      {
        "type": "Stack Overflow",
        "url": "https://stackoverflow.com/users/12345/lance-alonso",
        "snippet": "5.2K reputation | JavaScript, React, Node.js expert | 150+ answers"
      }
    ]
  },
  {
    "id": "3",
    "name": "Lance Alonso (Business Professional)",
    "confidenceScore": 88,
    "sources": [
      {
        "type": "LinkedIn",
        "url": "https://linkedin.com/in/lance-alonso-business",
        "snippet": "Senior Project Manager at Fortune 500 Company | MBA | 10+ years experience in operations"
      },
      {
        "type": "Company Directory",
        "url": "https://bigcorp.com/team/lance-alonso",
        "snippet": "Lance Alonso - Senior Project Manager, Operations Division"
      },
      {
        "type": "Professional Blog",
        "url": "https://medium.com/@lance.alonso.biz",
        "snippet": "Sharing insights on project management, leadership, and business strategy"
      }
    ]
  },
  {
    "id": "4",
    "name": "Lance Alonso (Artist/Creative)",
    "confidenceScore": 82,
    "sources": [
      {
        "type": "Behance",
        "url": "https://behance.net/lancealonso",
        "snippet": "Graphic Designer & Digital Artist | Brand identity specialist | 500+ followers"
      },
      {
        "type": "Dribbble",
        "url": "https://dribbble.com/lancealonso",
        "snippet": "UI/UX Designer with a passion for minimalist design and user experience"
      },
      {
        "type": "ArtStation",
        "url": "https://artstation.com/lancealonso",
        "snippet": "Digital illustrator specializing in character design and concept art"
      }
    ]
  }
];

// Platform types for validation and categorization
const SUPPORTED_PLATFORMS = [
  'Twitter',
  'LinkedIn',
  'GitHub',
  'Instagram',
  'Discord',
  'Email',
  'Personal Website',
  'Stack Overflow',
  'Company Directory',
  'Professional Blog',
  'Behance',
  'Dribbble',
  'ArtStation',
  'YouTube',
  'TikTok',
  'Reddit'
];

// API rate limiting and scraping settings
const SCRAPING_CONFIG = {
  MAX_RESULTS_PER_PLATFORM: 10,
  REQUEST_TIMEOUT: 30000,
  DELAY_BETWEEN_REQUESTS: 1000,
  MAX_CONCURRENT_REQUESTS: 3
};

module.exports = {
  MOCK_PROFILES,
  SUPPORTED_PLATFORMS,
  SCRAPING_CONFIG
};