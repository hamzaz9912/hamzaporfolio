import axios from 'axios';

const NEWS_API_KEY = process.env.NEWS_API_KEY;

export async function getTechNews(page: number = 1, pageSize: number = 20) {
  const newsResponse = await axios.get('https://newsapi.org/v2/everything', {
    params: {
      q: 'technology OR programming OR javascript OR react OR nodejs OR AI OR "machine learning" OR web development OR software',
      domains: 'techcrunch.com,arstechnica.com,wired.com,theverge.com,engadget.com,venturebeat.com,github.blog,reactjs.org,dev.to,medium.com',
      language: 'en',
      sortBy: 'publishedAt',
      page: page,
      pageSize: pageSize,
      apiKey: NEWS_API_KEY
    }
  });

  const articles = newsResponse.data.articles
    .filter((article: any) => article.title && article.description && article.url)
    .map((article: any) => ({
      id: article.url.split('/').pop() || Date.now(),
      title: article.title,
      summary: article.description || article.content?.substring(0, 200) + '...',
      category: getCategoryFromTitle(article.title),
      readTime: `${Math.ceil((article.content?.length || 500) / 200)} min read`,
      publishedAt: article.publishedAt,
      source: article.source.name,
      url: article.url,
      trending: isRecentlyPublished(article.publishedAt),
      image: article.urlToImage
    }));

  return {
    articles,
    totalResults: newsResponse.data.totalResults,
    page: page,
    pageSize: pageSize
  };
}

function getCategoryFromTitle(title: string) {
  const titleLower = title.toLowerCase();
  if (titleLower.includes('ai') || titleLower.includes('artificial intelligence') || titleLower.includes('machine learning')) return 'AI/ML';
  if (titleLower.includes('react') || titleLower.includes('javascript') || titleLower.includes('frontend') || titleLower.includes('vue') || titleLower.includes('angular')) return 'Frontend';
  if (titleLower.includes('node') || titleLower.includes('backend') || titleLower.includes('server') || titleLower.includes('api')) return 'Backend';
  if (titleLower.includes('mobile') || titleLower.includes('app') || titleLower.includes('ios') || titleLower.includes('android') || titleLower.includes('flutter')) return 'Mobile';
  if (titleLower.includes('blockchain') || titleLower.includes('crypto') || titleLower.includes('web3') || titleLower.includes('nft')) return 'Web3';
  if (titleLower.includes('security') || titleLower.includes('cybersecurity') || titleLower.includes('vulnerability')) return 'Security';
  if (titleLower.includes('devops') || titleLower.includes('deployment') || titleLower.includes('docker') || titleLower.includes('kubernetes')) return 'DevOps';
  if (titleLower.includes('quantum')) return 'Quantum';
  return 'Technology';
}

function isRecentlyPublished(publishedAt: string) {
  const publishDate = new Date(publishedAt);
  const now = new Date();
  const hoursDiff = (now.getTime() - publishDate.getTime()) / (1000 * 60 * 60);
  return hoursDiff <= 24; // Consider trending if published within 24 hours
}