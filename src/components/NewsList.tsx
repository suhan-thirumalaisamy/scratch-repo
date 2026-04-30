"use client";

import { useEffect, useState } from "react";
import NewsCard from "./NewsCard";

interface Article {
  title: string;
  description: string;
  urlToImage: string;
  url: string;
  source: { name: string };
  publishedAt: string;
}

export default function NewsList() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch("/api/news");
        const data = await response.json();

        if (!response.ok) {
          setError(data.error || "Failed to fetch news");
          return;
        }

        setArticles(data.articles || []);
      } catch (err) {
        setError("Failed to fetch news");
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

  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-gray-600">No news articles available</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <NewsCard
          key={index}
          title={article.title}
          description={article.description || ""}
          image={article.urlToImage || ""}
          url={article.url}
          source={article.source.name}
          publishedAt={article.publishedAt}
        />
      ))}
    </div>
  );
}
