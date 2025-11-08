// app/screens/Home.js (الإصدار النهائي مع زر البحث)

import React, { useEffect, useState } from "react";
import { 
    View, 
    Text, 
    ScrollView, 
    Image, 
    TouchableOpacity, 
    StyleSheet, 
    ActivityIndicator,
    Dimensions // <--- أضفت Dimensions تحسباً للحاجة إليها في ستايلات أخرى، وإن لم تُستخدم هنا تحديداً
} from "react-native";
import { Feather } from '@expo/vector-icons'; // <--- (1) استيراد الأيقونة
import { getPopularMovies, getTopRatedMovies, imageLink } from "../api/movies"; 

// مكون يعرض قائمة أفلام أفقية
const MovieList = ({ title, data, navigation }) => (
    <View style={styles.listSection}>
        <Text style={styles.title}>{title}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {data.map((movie) => (
                <TouchableOpacity
                    key={movie.id}
                    onPress={() => navigation.navigate("Details", { id: movie.id, title: movie.title })}
                    style={styles.posterContainer}
                >
                    <Image
                        source={{ uri: imageLink(movie.poster_path) }}
                        style={styles.poster}
                    />
                    <Text style={styles.movieTitle} numberOfLines={1}>{movie.title}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    </View>
);

export default function Home({ navigation }) {
    const [popular, setPopular] = useState([]);
    const [topRated, setTopRated] = useState([]);
    const [loading, setLoading] = useState(true); // حالة التحميل

    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        try {
            const [popularRes, topRatedRes] = await Promise.all([
                getPopularMovies(),
                getTopRatedMovies(),
            ]);

            setPopular(popularRes.data.results);
            setTopRated(topRatedRes.data.results);
        } catch (error) {
            console.error("API Error:", error.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={[styles.container, styles.loading]}>
                <ActivityIndicator size="large" color="#FFD700" />
                <Text style={styles.loadingText}>Loading Movies...</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            
            {/* --- (2) شريط العنوان وزر البحث المُضاف --- */}
            <View style={styles.header}> 
                <Text style={styles.mainHeader}>🎬 Movie App</Text>
                <TouchableOpacity 
                    onPress={() => navigation.navigate('Search')} // <--- (3) الانتقال لشاشة البحث
                    style={styles.searchButton}
                >
                    <Feather name="search" size={24} color="#FFD700" />
                </TouchableOpacity>
            </View>
            {/* -------------------------------------- */}

            <MovieList title="Popular Movies" data={popular} navigation={navigation} />
            <MovieList title="Top Rated" data={topRated} navigation={navigation} />
            <View style={{height: 50}}/> 
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111",
    },
    loading: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: '#fff',
        marginTop: 10,
        fontSize: 16,
    },
    // ستايلات جديدة لتموضع العنوان وزر البحث
    header: { 
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingTop: 30, // لتفادي الـ Notch
        paddingBottom: 10,
    },
    mainHeader: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "900",
    },
    searchButton: {
        padding: 5,
    },
    // --- نهاية ستايلات الهيدر الجديدة ---
    
    listSection: {
        paddingVertical: 10,
    },
    title: {
        color: "#FFD700", // لون ذهبي للعناوين
        fontSize: 22,
        fontWeight: "bold",
        marginHorizontal: 10,
        marginBottom: 10,
    },
    posterContainer: {
        marginHorizontal: 5,
        width: 140,
    },
    poster: {
        width: 140,
        height: 210,
        borderRadius: 10,
    },
    movieTitle: {
        color: "#fff",
        textAlign: 'center',
        marginTop: 5,
        fontSize: 14,
    }
});