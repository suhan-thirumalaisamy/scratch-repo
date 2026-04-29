import axios from 'axios';

const NEWS_API_KEY = 'demo';
const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines';

export const fetchNews = async () => {
  try {
    const response = await axios.get(NEWS_API_URL, {
      params: {
        country: 'us',
        apiKey: NEWS_API_KEY
      }
    });
    return response.data.articles || [];
  } catch (error) {
    console.error('Error fetching news:', error);
    return getMockNews();
  }
};

const getMockNews = () => {
  return [
    {
      title: 'Breaking News: Technology Advances',
      description: 'Latest developments in the tech industry are reshaping how we work and communicate.',
      urlToImage: 'https://via.placeholder.com/300x200?text=Tech+News',
      url: '#',
      source: { name: 'Tech Daily' }
    },
    {
      title: 'Global Markets Show Strong Growth',
      description: 'Financial markets around the world are experiencing positive momentum this quarter.',
      urlToImage: 'https://via.placeholder.com/300x200?text=Markets',
      url: '#',
      source: { name: 'Finance Weekly' }
    },
    {
      title: 'New Scientific Discovery',
      description: 'Researchers announce groundbreaking findings that could change our understanding of science.',
      urlToImage: 'https://via.placeholder.com/300x200?text=Science',
      url: '#',
      source: { name: 'Science Today' }
    },
    {
      title: 'Sports Update: Championship Results',
      description: 'The latest championship games deliver exciting moments and unexpected outcomes.',
      urlToImage: 'https://via.placeholder.com/300x200?text=Sports',
      url: '#',
      source: { name: 'Sports Central' }
    },
    {
      title: 'Entertainment: New Movie Releases',
      description: 'This week brings several highly anticipated film releases to theaters worldwide.',
      urlToImage: 'https://via.placeholder.com/300x200?text=Entertainment',
      url: '#',
      source: { name: 'Entertainment Hub' }
    },
    {
      title: 'Health: Wellness Tips for 2024',
      description: 'Experts share the best practices for maintaining health and wellness throughout the year.',
      urlToImage: 'https://via.placeholder.com/300x200?text=Health',
      url: '#',
      source: { name: 'Health & Wellness' }
    }
  ];
};
