// src/pages/HomePage.jsx
import { useRecipes } from '../hooks/useRecipes';
import HeroSection from '../components/home/HeroSection';
import FeaturedMakananSection from '../components/home/FeaturedMakananSection';
import FeaturedMinumanSection from '../components/home/FeaturedMinumanSection';

export default function HomePage({ onRecipeClick, onNavigate }) {
  // Fetch featured makanan (food) recipes from API
  const { 
    recipes: featuredMakanan, 
    loading: loadingMakanan,
    error: errorMakanan 
  } = useRecipes({
    category: 'makanan',
    limit: 3,
    sort_by: 'created_at',
    order: 'desc'
  });

  // Fetch featured minuman (drinks) recipes from API
  const { 
    recipes: featuredMinuman,
    loading: loadingMinuman,
    error: errorMinuman
  } = useRecipes({
    category: 'minuman',
    limit: 2,
    sort_by: 'created_at',
    order: 'desc'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f9fafb] via-white to-[#f3f4f6] pb-24">
      {/* Hero Section dengan padding top untuk navbar */}
      <div className="animate-[fadeIn_0.6s_ease-out]">
        <HeroSection />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-8 space-y-16">
        {/* Featured Makanan Section dengan animasi */}
        <div className="animate-[fadeInUp_0.7s_ease-out]">
          <FeaturedMakananSection
            recipes={featuredMakanan}
            loading={loadingMakanan}
            error={errorMakanan}
            onRecipeClick={onRecipeClick}
            onNavigate={onNavigate}
          />
        </div>

        {/* Featured Minuman Section dengan animasi */}
        <div className="animate-[fadeInUp_0.8s_ease-out]">
          <FeaturedMinumanSection
            recipes={featuredMinuman}
            loading={loadingMinuman}
            error={errorMinuman}
            onRecipeClick={onRecipeClick}
            onNavigate={onNavigate}
          />
        </div>
      </div>

      {/* Custom CSS Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
