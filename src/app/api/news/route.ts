import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Using NewsAPI.org free tier
    const apiKey = process.env.NEWS_API_KEY || 'demo';
    const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;

    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      // Return mock data if API fails
      return NextResponse.json({
        articles: getMockNews(),
      });
    }

    const data = await response.json();

    const articles = (data.articles || []).map((article: any, index: number) => ({
      id: `${index}-${Date.now()}`,
      title: article.title,
      description: article.description || 'No description available',
      image: article.urlToImage,
      url: article.url,
      source: article.source?.name || 'Unknown',
      publishedAt: article.publishedAt,
    }));

    return NextResponse.json({ articles });
  } catch (error) {
    console.error('News API error:', error);
    return NextResponse.json({
      articles: getMockNews(),
    });
  }
}

function getMockNews() {
  return [
    {
      id: '1',
      title: 'Breaking: New Technology Revolutionizes Industry',
      description: 'A groundbreaking new technology has emerged that is set to transform the industry landscape.',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=300&fit=crop',
      url: '#',
      source: 'Tech News Daily',
      publishedAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Global Markets Show Strong Growth',
      description: 'Financial markets around the world are experiencing unprecedented growth this quarter.',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&h=300&fit=crop',
      url: '#',
      source: 'Finance Weekly',
      publishedAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: '3',
      title: 'Climate Action Initiatives Gain Momentum',
      description: 'Countries worldwide are stepping up their efforts to combat climate change with new initiatives.',
      image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=500&h=300&fit=crop',
      url: '#',
      source: 'Environmental News',
      publishedAt: new Date(Date.now() - 172800000).toISOString(),
    },
    {
      id: '4',
      title: 'Sports: Championship Finals Announced',
      description: 'The championship finals have been officially announced with exciting matchups ahead.',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
      url: '#',
      source: 'Sports Central',
      publishedAt: new Date(Date.now() - 259200000).toISOString(),
    },
    {
      id: '5',
      title: 'Entertainment: New Film Breaks Box Office Records',
      description: 'A highly anticipated film has broken multiple box office records in its opening weekend.',
      image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=300&fit=crop',
      url: '#',
      source: 'Entertainment Weekly',
      publishedAt: new Date(Date.now() - 345600000).toISOString(),
    },
    {
      id: '6',
      title: 'Health: New Medical Breakthrough Announced',
      description: 'Researchers have announced a significant breakthrough in medical treatment and prevention.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=300&fit=crop',
      url: '#',
      source: 'Health Today',
      publishedAt: new Date(Date.now() - 432000000).toISOString(),
    },
  ];
}
