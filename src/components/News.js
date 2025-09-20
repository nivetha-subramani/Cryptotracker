import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './New.css'; // Custom styles for scrolling ticker

function New() {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiKey = process.env.REACT_APP_NEWS_API_KEY;

    const NEWS_API_URL = `https://api.allorigins.win/get?url=${encodeURIComponent(
      `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`
    )}`;

    axios
      .get(NEWS_API_URL)
      .then((response) => {
        const parsedData = JSON.parse(response.data.contents);

        if (Array.isArray(parsedData.articles)) {
          setNews(parsedData.articles);
        } else {
          setNews([]);
        }
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('API Error:', error);
        setError('Failed to fetch news');
        setIsLoading(false);
      });
  }, []);

  if (isLoading) return <div>Loading news...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="news-ticker-container">
      <div className="news-ticker">
        {news.length > 0 ? (
          news.map((article, index) => (
            <span key={index} className="news-item">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {article.title}
              </a>
            </span>
          ))
        ) : (
          <span className="news-item">No news available</span>
        )}
      </div>
    </div>
  );
}

export default New;
  