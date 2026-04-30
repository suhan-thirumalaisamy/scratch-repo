'use client';

import { useEffect, useState } from 'react';

interface Article {
  source: { id: string | null; name: string };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export function NewsList() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('/api/news');
        if (!response.ok) {
          throw new Error('Failed to fetch news');
        }
        const data = await response.json();
        setArticles(data.articles || []);
      } catch (err) {
        setError('Failed to load news');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-lg text-gray-600">Loading news...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md bg-red-50 p-4">
        <p className="text-sm font-medium text-red-800">{error}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.slice(0, 9).map((article, index) => (
        <article
          key={index}
          className="overflow-hidden rounded-lg border border-gray-200 shadow-md transition-shadow hover:shadow-lg"
        >
          {article.urlToImage && (
            <img
              src={article.urlToImage}
              alt={article.title}
              className="h-48 w-full object-cover"
            />
          )}
          <div className="p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase">
              {article.source.name}
            </p>
            <h3 className="mt-2 line-clamp-2 text-lg font-semibold text-gray-900">
              {article.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-sm text-gray-600">
              {article.description}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-gray-500">
                {new Date(article.publishedAt).toLocaleDateString()}
              </span>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-600 hover:text-blue-500"
              >
                Read more →
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
