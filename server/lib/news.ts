import axios from 'axios';

const NEWS_API_KEY = process.env.NEWS_API_KEY;

export async function getTechNews(page: number = 1, pageSize: number = 20) {
  // If no API key, return mock data
  if (!NEWS_API_KEY) {
    return getMockTechNews(page, pageSize);
  }

  try {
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

  } catch (error) {
    console.log('News API unavailable, using mock data');
    return getMockTechNews(page, pageSize);
  }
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

function getMockTechNews(page: number = 1, pageSize: number = 20) {
  const mockArticles = [
    {
      id: '1',
      title: 'React 19 Brings New Features for Modern Web Development',
      summary: 'The latest React version introduces server components, improved hooks, and better performance optimizations for building scalable applications.',
      category: 'Frontend',
      readTime: '5 min read',
      publishedAt: new Date().toISOString(),
      source: 'React Blog',
      url: 'https://react.dev/blog',
      trending: true,
      image: 'https://via.placeholder.com/400x200?text=React+19'
    },
    {
      id: '2',
      title: 'Node.js 22 LTS Released with Enhanced Performance',
      summary: 'The new Long Term Support version of Node.js brings significant performance improvements and security updates.',
      category: 'Backend',
      readTime: '4 min read',
      publishedAt: new Date(Date.now() - 3600000).toISOString(),
      source: 'Node.js Foundation',
      url: 'https://nodejs.org/blog',
      trending: true,
      image: 'https://via.placeholder.com/400x200?text=Node.js+22'
    },
    {
      id: '3',
      title: 'AI-Powered Development Tools Transform Coding Workflow',
      summary: 'Machine learning models are revolutionizing how developers write, debug, and optimize code across various programming languages.',
      category: 'AI/ML',
      readTime: '6 min read',
      publishedAt: new Date(Date.now() - 7200000).toISOString(),
      source: 'TechCrunch',
      url: 'https://techcrunch.com',
      trending: false,
      image: 'https://via.placeholder.com/400x200?text=AI+Development'
    },
    {
      id: '4',
      title: 'TypeScript 5.5 Introduces Better Type Inference',
      summary: 'The latest TypeScript release brings improved type checking, better IntelliSense, and enhanced developer experience.',
      category: 'Frontend',
      readTime: '3 min read',
      publishedAt: new Date(Date.now() - 10800000).toISOString(),
      source: 'TypeScript Blog',
      url: 'https://devblogs.microsoft.com/typescript',
      trending: false,
      image: 'https://via.placeholder.com/400x200?text=TypeScript+5.5'
    },
    {
      id: '5',
      title: 'Web3 Development: Building Decentralized Applications',
      summary: 'A comprehensive guide to creating dApps using modern frameworks and blockchain technologies.',
      category: 'Web3',
      readTime: '8 min read',
      publishedAt: new Date(Date.now() - 14400000).toISOString(),
      source: 'Web3 Developer',
      url: 'https://web3.dev',
      trending: false,
      image: 'https://via.placeholder.com/400x200?text=Web3+Development'
    }
  ];

  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedArticles = mockArticles.slice(startIndex, endIndex);

  return {
    articles: paginatedArticles,
    totalResults: mockArticles.length,
    page: page,
    pageSize: pageSize
  };
}