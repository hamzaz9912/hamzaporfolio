import { motion } from "framer-motion";
import { Newspaper, TrendingUp, Zap, Brain, Rocket, Clock, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/navigation/navbar";
import Footer from "@/components/sections/footer";
import FloatingButtons from "@/components/ui/floating-buttons";
import BackToTop from "@/components/ui/back-to-top";
import Chatbot from "@/components/ui/chatbot";

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  publishedAt: string;
  source: string;
  url: string;
  trending: boolean;
}

export default function TechNews() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  
  const fetchTechNews = async (page: number = 1) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/tech-news?page=${page}&pageSize=20`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch news');
      }
      
      const data = await response.json();
      setNews(data.articles);
      setTotalResults(data.totalResults);
      setCurrentPage(data.page);
    } catch (error) {
      console.error('Error fetching news:', error);
      // Fallback to mock data if API fails
      setNews([{
        id: "error",
        title: "Unable to fetch real-time news",
        summary: "We're experiencing technical difficulties fetching the latest tech news. Please try again later.",
        category: "System",
        readTime: "1 min read",
        publishedAt: new Date().toISOString(),
        source: "System",
        url: "#",
        trending: false
      }]);
    } finally {
      setLoading(false);
    }
  };

  const categories = ["All", "AI/ML", "Frontend", "Backend", "Mobile", "Web3", "DevOps", "Security", "Quantum"];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "AI/ML": return Brain;
      case "Frontend": return Zap;
      case "Backend": return Rocket;
      case "Mobile": return Rocket;
      case "Web3": return TrendingUp;
      default: return Newspaper;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "AI/ML": return "from-purple-500 to-pink-500";
      case "Frontend": return "from-blue-500 to-cyan-500"; 
      case "Backend": return "from-green-500 to-emerald-500";
      case "Mobile": return "from-orange-500 to-red-500";
      case "Web3": return "from-yellow-500 to-orange-500";
      case "DevOps": return "from-indigo-500 to-purple-500";
      case "Security": return "from-red-500 to-pink-500";
      case "Quantum": return "from-violet-500 to-purple-500";
      default: return "from-gray-500 to-gray-600";
    }
  };

  useEffect(() => {
    fetchTechNews(1);
    
    // Auto-refresh news every 5 minutes
    const interval = setInterval(() => {
      fetchTechNews(currentPage);
    }, 300000);
    
    return () => clearInterval(interval);
  }, []);
  
  useEffect(() => {
    if (selectedCategory !== "All") {
      // Re-fetch when category changes
      fetchTechNews(1);
    }
  }, [selectedCategory]);

  const filteredNews = news.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const trendingNews = news.filter(item => item.trending);

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full"
          />
          <span className="ml-3 text-lg">Loading latest tech news...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Tech <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">News</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
              Real-time AI-curated technology news and insights from top sources
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground mb-8">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live updates every 5 minutes</span>
            </div>
            <div className="max-w-md mx-auto">
              <Input
                type="text"
                placeholder="Search tech news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-8 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <TrendingUp className="w-6 h-6 mr-2" />
            <h2 className="text-xl font-bold">Trending Now</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingNews.slice(0, 3).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <h3 className="font-semibold text-sm mb-2 line-clamp-2">{item.title}</h3>
                <p className="text-xs text-white/80">{item.source} • {item.readTime}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredNews.map((item, index) => {
              const CategoryIcon = getCategoryIcon(item.category);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group cursor-pointer"
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`flex items-center px-3 py-1 rounded-full bg-gradient-to-r ${getCategoryColor(item.category)} text-white text-sm font-medium`}>
                        <CategoryIcon className="w-4 h-4 mr-2" />
                        {item.category}
                      </div>
                      {item.trending && (
                        <div className="flex items-center text-orange-500 text-sm font-medium">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          Trending
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {item.title}
                    </h2>

                    {/* Summary */}
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {item.summary}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {item.readTime}
                      </div>
                      <div className="flex items-center">
                        <span>{item.source}</span>
                        <span className="mx-2">•</span>
                        <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {/* Action */}
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <Button variant="outline" size="sm" className="w-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Read Full Article
                      </Button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {filteredNews.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Newspaper className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* AI Insights Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Brain className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">AI-Powered Insights</h2>
            <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
              Our AI analyzes thousands of tech articles daily to bring you the most relevant and impactful news in software development
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <Zap className="w-8 h-8 mb-3 text-yellow-300" />
                <h3 className="font-semibold mb-2">Real-time Updates</h3>
                <p className="text-sm text-purple-100">News updated every hour from 100+ trusted sources</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <TrendingUp className="w-8 h-8 mb-3 text-green-300" />
                <h3 className="font-semibold mb-2">Trend Analysis</h3>
                <p className="text-sm text-purple-100">AI identifies emerging trends and breaking stories</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <Brain className="w-8 h-8 mb-3 text-blue-300" />
                <h3 className="font-semibold mb-2">Smart Curation</h3>
                <p className="text-sm text-purple-100">Personalized content based on your interests</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
      <BackToTop />
      <Chatbot />
    </div>
  );
}