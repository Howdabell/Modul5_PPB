// src/pages/ProfilePage.jsx
import { useState, useRef, useEffect } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import { useReviews } from '../hooks/useReviews';
import userService from '../services/userService';
import { Camera, Edit3, Loader, Star, Clock, ChefHat, Heart, User, Award, MessageSquare, ThumbsUp, Calendar, Mail } from 'lucide-react';
import ConfirmModal from '../components/modals/ConfirmModal';

const DEFAULT_AVATAR = 'https://avatar.vercel.sh/user.png?size=200';

// Komponen kartu resep dengan style iOS
function FavoriteRecipeCard({ recipe, onClick }) {
    const categoryColor = recipe.category === 'minuman' ? 'blue' : 'orange';

    return (
        <div
            onClick={onClick}
            className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
        >
            {/* Badge Kategori */}
            <div className="absolute top-3 right-3 z-20">
                <span
                    className={`text-xs font-semibold uppercase tracking-wider ${categoryColor === 'orange'
                            ? 'text-orange-700 bg-orange-100'
                            : 'text-blue-700 bg-blue-100'
                        } px-3 py-1.5 rounded-xl shadow-sm`}
                >
                    {recipe.category}
                </span>
            </div>

            {/* Image Container */}
            <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                    src={recipe.image_url}
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Heart Icon */}
                <div className="absolute bottom-3 right-3 z-10">
                    <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md">
                        <Heart className="w-4 h-4 text-red-500" fill="currentColor" />
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg mb-3 line-clamp-2 group-hover:text-gray-700 transition-colors">
                    {recipe.name}
                </h3>

                {/* Info Pills */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
                        <Clock className="w-3.5 h-3.5 text-gray-600" />
                        <span className="text-sm font-medium text-gray-700">{recipe.prep_time} mnt</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
                        <ChefHat className="w-3.5 h-3.5 text-gray-600" />
                        <span className="text-sm font-medium text-gray-700 capitalize">{recipe.difficulty}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ProfilePage({ onRecipeClick }) {
    const [profile, setProfile] = useState(userService.getUserProfile());
    const [isEditingName, setIsEditingName] = useState(false);
    const [username, setUsername] = useState(profile.username);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);

    const {
        favorites,
        loading: favLoading,
        error: favError,
    } = useFavorites();

    const handleAvatarClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            alert('Format file harus .jpg, .jpeg, .png, atau .webp');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Ukuran file maksimal 5MB');
            return;
        }

        setIsUploading(true);

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result;
            const result = userService.updateAvatar(base64String);

            if (result.success) {
                setProfile(result.data);
            } else {
                alert('Gagal memperbarui foto: ' + result.message);
            }
            setIsUploading(false);
        };
        reader.readAsDataURL(file);
    };

    const handleUsernameSave = () => {
        if (username.trim().length < 3) {
            alert('Nama pengguna minimal 3 karakter');
            return;
        }
        const result = userService.updateUsername(username);
        if (result.success) {
            setProfile(result.data);
            setIsEditingName(false);
        } else {
            alert('Gagal menyimpan nama: ' + result.message);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f9fafb] via-white to-[#f3f4f6] pb-24">
            <main className="max-w-7xl mx-auto px-4 pt-24 pb-8">

                {/* LAYOUT GRID DENGAN SIDEBAR */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 animate-[fadeIn_0.6s_ease-out]">

                    {/* LEFT SIDEBAR - Profile Card iOS Style */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm sticky top-24 transform transition-all duration-300 hover:shadow-md">

                            {/* Avatar Section - Centered */}
                            <div className="flex flex-col items-center mb-6 animate-[fadeInUp_0.7s_ease-out]">
                                <div className="relative mb-4">
                                    <img
                                        src={profile.avatar || DEFAULT_AVATAR}
                                        alt="Foto Profil"
                                        className="w-28 h-28 rounded-full object-cover border-4 border-gray-100 shadow-md"
                                    />
                                    <button
                                        onClick={handleAvatarClick}
                                        disabled={isUploading}
                                        className="absolute -bottom-1 -right-1 w-9 h-9 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-all hover:scale-110 active:scale-95 disabled:opacity-50"
                                        title="Ganti Foto"
                                    >
                                        {isUploading ? (
                                            <Loader className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <Camera className="w-4 h-4" />
                                        )}
                                    </button>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileChange}
                                        className="hidden"
                                        accept="image/jpeg, image/png, image/webp"
                                    />
                                </div>

                                {/* Username Edit */}
                                {isEditingName ? (
                                    <div className="w-full space-y-2">
                                        <input
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent text-sm font-semibold text-center transition-all duration-200"
                                            placeholder="Masukkan nama..."
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleUsernameSave}
                                                className="flex-1 px-3 py-2.5 bg-blue-500 text-white rounded-xl hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 text-sm font-semibold transform hover:scale-105 active:scale-95"
                                            >
                                                Simpan
                                            </button>
                                            <button
                                                onClick={() => setIsEditingName(false)}
                                                className="flex-1 px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 active:bg-gray-300 transition-all duration-200 text-sm font-semibold transform hover:scale-105 active:scale-95"
                                            >
                                                Batal
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center w-full">
                                        <div className="flex items-center justify-center gap-2 mb-2">
                                            <h1 className="text-2xl font-bold text-gray-900">
                                                {profile.username}
                                            </h1>
                                            <button
                                                onClick={() => {
                                                    setUsername(profile.username);
                                                    setIsEditingName(true);
                                                }}
                                                className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-gray-100 rounded-lg transition-all duration-200 transform hover:scale-110"
                                                title="Edit Nama"
                                            >
                                                <Edit3 className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="inline-flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full">
                                            <User className="w-3 h-3 text-gray-600" />
                                            <p className="text-xs text-gray-600 font-mono">
                                                {profile.userId}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Divider */}
                            <div className="border-t border-gray-200 my-6"></div>

                            {/* Stats Grid - iOS Style */}
                            <div className="grid grid-cols-2 gap-3 mb-6 animate-[fadeInUp_0.8s_ease-out]">
                                <div className="text-center p-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl border border-red-100">
                                    <Heart className="w-5 h-5 text-red-500 mx-auto mb-2" fill="currentColor" />
                                    <p className="text-2xl font-bold text-gray-900 mb-1">
                                        {favLoading ? '...' : favorites.length}
                                    </p>
                                    <span className="text-xs text-gray-600 font-semibold">Favorit</span>
                                </div>

                                <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl border border-amber-100">
                                    <Award className="w-5 h-5 text-amber-500 mx-auto mb-2" />
                                    <p className="text-2xl font-bold text-gray-900 mb-1">
                                        {favorites.length >= 10 ? 'Pro' : 'Pemula'}
                                    </p>
                                    <span className="text-xs text-gray-600 font-semibold">Level</span>
                                </div>
                            </div>

                            {/* Additional Info List */}
                            <div className="space-y-3 animate-[fadeInUp_0.9s_ease-out]">
                                <div className="flex items-center gap-3 text-sm text-gray-600 p-2 rounded-xl hover:bg-gray-50 transition-colors duration-200">
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                    <span>Bergabung hari ini</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600 p-2 rounded-xl hover:bg-gray-50 transition-colors duration-200">
                                    <ChefHat className="w-4 h-4 text-gray-400" />
                                    <span>Chef Enthusiast</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT CONTENT - Recipes iOS Style */}
                    <div className="lg:col-span-2">
                        {/* Section Header */}
                        <div className="flex items-center justify-between mb-6 animate-[fadeIn_0.7s_ease-out]">
                            <div className="flex items-center gap-3">
                                <div className="bg-gradient-to-br from-red-500 to-pink-500 p-2.5 rounded-2xl shadow-sm">
                                    <Heart className="w-5 h-5 text-white" fill="currentColor" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        Resep Favorit
                                    </h2>
                                    <p className="text-gray-500 text-sm">
                                        {favorites.length} resep tersimpan
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Loading - iOS Style */}
                        {favLoading && (
                            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm animate-[fadeIn_0.5s_ease-out]">
                                <div className="animate-[spin_2s_linear_infinite] mb-4">
                                    <Heart className="w-12 h-12 text-red-500 mx-auto" />
                                </div>
                                <p className="text-gray-500 text-lg font-medium animate-pulse">Memuat resep favorit...</p>
                            </div>
                        )}

                        {/* Error - iOS Style */}
                        {favError && (
                            <div className="text-center py-16 bg-red-50 border border-red-200 rounded-3xl p-8 animate-[fadeInUp_0.5s_ease-out]">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mb-4">
                                    <span className="text-xl">⚠️</span>
                                </div>
                                <p className="text-red-900 font-bold text-base mb-1">Terjadi Kesalahan</p>
                                <p className="text-red-700 text-sm">{favError}</p>
                            </div>
                        )}

                        {/* Content */}
                        {!favLoading && !favError && (
                            <div className="animate-[fadeInUp_0.8s_ease-out]">
                                {favorites.length === 0 ? (
                                    <div className="text-center py-20 bg-white rounded-3xl p-12 border border-gray-100 shadow-sm">
                                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-6 animate-[bounce_1s_ease-in-out_infinite]">
                                            <Heart className="w-8 h-8 text-gray-400" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                            Belum Ada Favorit
                                        </h3>
                                        <p className="text-gray-500 text-sm max-w-md mx-auto">
                                            Mulai tambahkan resep favorit Anda dengan menekan tombol ❤️ pada resep yang Anda suka!
                                        </p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        {favorites.map((recipe) => (
                                            <FavoriteRecipeCard
                                                key={recipe.id}
                                                recipe={recipe}
                                                onClick={() => onRecipeClick(recipe.id, recipe.category)}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>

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
