// api/movies.js (الإصدار المحسّن)

import axios from "axios";
import { TMDB_KEY } from "@env";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = TMDB_KEY;

// 1. إنشاء مثيل Axios مُعد مسبقًا
const tmdbApi = axios.create({
    baseURL: BASE_URL,
    // 2. إرسال المفتاح واللغة كمعاملات افتراضية (default params)
    params: {
        api_key: API_KEY,
        language: "en-US",
    },
});

// 3. الدوال الآن تستخدم المثيل الجديد (tmdbApi) ولا تحتاج لتمرير api_key يدوياً
export const getPopularMovies = () => 
    tmdbApi.get('/movie/popular');

export const getTopRatedMovies = () => 
    tmdbApi.get('/movie/top_rated');

export const searchMovies = (query) => 
    tmdbApi.get('/search/movie', {
        // يمكنك إضافة معامل query هنا فقط
        params: {
            query: query,
        }
    });

export const getMovieDetails = (id) => 
    tmdbApi.get(`/movie/${id}`);
// ... (باقي كود getMovieDetails)

/**
 * دالة مساعدة لإنشاء رابط الصورة (يجب تصديرها).
 * @param {string} path - مسار الصورة القادم من الـ API
 * @param {string} size - حجم الصورة المطلوب (مثال: 'w500', 'original')
 */
export const imageLink = (path, size = 'w500') => {
    if (!path) {
        // يمكنك وضع رابط صورة احتياطية (placeholder) هنا
        return 'https://via.placeholder.com/500x750?text=No+Image'; 
    }
    return `https://image.tmdb.org/t/p/${size}${path}`;
}
// api/movies.js (إضافة الدوال الجديدة)

// ... (باقي الدوال الموجودة: getPopularMovies, getTopRatedMovies, searchMovies, getMovieDetails)

// الدوال الجديدة:
export const getMovieCredits = (id) =>
    tmdbApi.get(`/movie/${id}/credits`);

export const getSimilarMovies = (id) =>
    tmdbApi.get(`/movie/${id}/similar`);