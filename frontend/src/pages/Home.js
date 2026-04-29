import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchNews } from '../services/newsService';

function Home() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      const articles = await fetchNews();
      setNews(articles);
      setLoading(false);
    };

    loadNews();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    <div>
      <div className="header">
        <h1>Welcome, {username}!</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <div className="container">
        <h2>Latest News</h2>
        {loading ? (
          <div className="loading">Loading news...</div>
        ) : (
          <div className="news-container">
            {news.map((article, index) => (
              <div key={index} className="news-card">
                {article.urlToImage && (
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    className="news-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                    }}
                  />
                )}
                <div className="news-content">
                  <div className="news-title">{article.title}</div>
                  <div className="news-source">
                    {article.source?.name || 'Unknown Source'}
                  </div>
                  <div className="news-description">
                    {article.description || 'No description available'}
                  </div>
                  {article.url && article.url !== '#' && (
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="news-link"
                    >
                      Read More →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
