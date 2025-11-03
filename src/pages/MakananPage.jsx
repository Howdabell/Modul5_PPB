// src/pages/MakananPage.jsx
import { useState } from 'react';
import { useRecipes } from '../hooks/useRecipes';
import RecipeGrid from '../components/makanan/RecipeGrid';
import AdvancedFilter from '../components/common/AdvancedFilter';
import { UtensilsCrossed, ChefHat, Sparkles, Search } from 'lucide-react';

export default function MakananPage({ onRecipeClick }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState({
        difficulty: '',
        sortBy: 'created_at',
        order: 'desc',
        prepTimeMax: '',
    });
    const [page, setPage] = useState(1);

    // Fetch recipes from API with all filters
    const { recipes, loading, error, pagination, refetch } = useRecipes({
        category: 'makanan',
        search: searchQuery || undefined,
        difficulty: filters.difficulty || undefined,
        page,
        limit: 12,
        sort_by: filters.sortBy,
        order: filters.order
    });

    const handleSearchChange = (query) => {
        setSearchQuery(query);
        setPage(1);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        setPage(1);
    };

    // Client-side filter for prep time
    const filteredRecipes = filters.prepTimeMax
        ? recipes.filter(recipe => recipe.prep_time <= parseInt(filters.prepTimeMax))
        : recipes;

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f9fafb] via-white to-[#f3f4f6] pb-24">
            {/* Main Content - Disesuaikan padding untuk navbar */}
            <div className="max-w-7xl mx-auto px-4 pt-24 pb-8">

                {/* Header Title - Posisi disesuaikan di bawah navbar */}
                <div className="mb-6 animate-[fadeIn_0.6s_ease-out]">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2.5 bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl shadow-sm transform transition-transform hover:scale-110 duration-300">
                            <ChefHat size={24} className="text-orange-600" />
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Resep</h1>
                    </div>
                    <p className="text-base text-gray-500 ml-0">Temukan resep makanan nusantara favorit Anda</p>
                </div>

                {/* Search Bar - iOS Style */}
                <div className="relative mb-8 animate-[fadeIn_0.7s_ease-out]">
                    <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 transition-colors duration-200" />
                    <input
                        type="text"
                        placeholder="Cari resep..."
                        value={searchQuery}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-gray-200/50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white shadow-sm transition-all duration-300 ease-in-out transform focus:scale-[1.01]"
                    />
                </div>

                {/* Filter Section - iOS Style dengan animasi */}
                <div className="mb-8 animate-[fadeInUp_0.8s_ease-out]">
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 backdrop-blur-sm transition-all duration-300 hover:shadow-md transform hover:-translate-y-1">
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles size={20} className="text-blue-500 animate-pulse" />
                            <h2 className="text-lg font-semibold text-gray-900">Filter Lanjutan</h2>
                        </div>
                        <AdvancedFilter filters={filters} onFilterChange={handleFilterChange} />
                    </div>
                </div>

                {/* Error State - iOS Style */}
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 rounded-2xl p-6 mb-8 animate-[fadeInUp_0.5s_ease-out] transform transition-all duration-300">
                        <p className="text-red-800 font-semibold flex items-center gap-2">
                            <UtensilsCrossed size={20} />
                            Oops! Terjadi Kesalahan
                        </p>
                        <p className="text-red-600 text-sm mt-2">{error}</p>
                        <button
                            onClick={() => refetch()}
                            className="mt-4 px-5 py-2.5 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 active:bg-red-700 transition-all duration-200 transform hover:scale-105 active:scale-95"
                        >
                            Coba Lagi
                        </button>
                    </div>
                )}

                {/* Loading State - iOS Style dengan animasi */}
                {loading && !recipes.length && (
                    <div className="flex items-center justify-center py-20 animate-[fadeIn_0.5s_ease-out]">
                        <div className="flex flex-col items-center gap-4">
                            <div className="animate-[spin_2s_linear_infinite]">
                                <ChefHat size={48} className="text-blue-500" />
                            </div>
                            <p className="text-gray-500 text-lg font-medium animate-pulse">Memuat resep lezat...</p>
                        </div>
                    </div>
                )}

                {/* Empty State - iOS Style dengan animasi */}
                {!loading && filteredRecipes.length === 0 && (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center animate-[fadeInUp_0.6s_ease-out] transform transition-all duration-300">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 animate-[bounce_1s_ease-in-out_infinite]">
                            <UtensilsCrossed size={32} className="text-gray-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Tidak Ada Resep Ditemukan</h3>
                        <p className="text-gray-500 mb-6">Coba ubah filter atau kata kunci pencarian Anda</p>
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setFilters({ difficulty: '', sortBy: 'created_at', order: 'desc', prepTimeMax: '' });
                                setPage(1);
                            }}
                            className="px-6 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 inline-block transform hover:scale-105 active:scale-95"
                        >
                            Reset Filter
                        </button>
                    </div>
                )}

                {/* Recipe Grid dengan animasi */}
                {!loading && filteredRecipes.length > 0 && (
                    <div className="animate-[fadeInUp_0.7s_ease-out]">
                        <RecipeGrid recipes={filteredRecipes} onRecipeClick={onRecipeClick} />

                        {/* Pagination - iOS Style dengan animasi */}
                        {pagination && pagination.total_pages > 1 && (
                            <div className="mt-12 flex items-center justify-center gap-3 animate-[fadeIn_0.8s_ease-out]">
                                <button
                                    onClick={() => setPage(Math.max(1, page - 1))}
                                    disabled={page === 1}
                                    className="px-5 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 active:bg-gray-100 transition-all duration-200 shadow-sm transform hover:scale-105 active:scale-95 disabled:hover:scale-100"
                                >
                                    ← Sebelumnya
                                </button>

                                <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-gray-200 shadow-sm">
                                    {Array.from({ length: Math.min(5, pagination.total_pages) }).map((_, i) => {
                                        const pageNum = Math.max(1, page - 2) + i;
                                        if (pageNum > pagination.total_pages) return null;

                                        return (
                                            <button
                                                key={pageNum}
                                                onClick={() => setPage(pageNum)}
                                                className={`px-3 py-1.5 rounded-lg font-semibold transition-all duration-300 transform hover:scale-110 ${pageNum === page
                                                        ? 'bg-blue-500 text-white shadow-md scale-110'
                                                        : 'text-gray-600 hover:bg-gray-100'
                                                    }`}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    })}
                                </div>

                                <button
                                    onClick={() => setPage(Math.min(pagination.total_pages, page + 1))}
                                    disabled={page === pagination.total_pages}
                                    className="px-5 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 active:bg-gray-100 transition-all duration-200 shadow-sm transform hover:scale-105 active:scale-95 disabled:hover:scale-100"
                                >
                                    Selanjutnya →
                                </button>
                            </div>
                        )}
                    </div>
                )}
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

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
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