// app/screens/Details.js

import React, { useEffect, useState } from "react";
import { 
    View, 
    Text, 
    ScrollView, 
    Image, 
    StyleSheet, 
    Dimensions, 
    ActivityIndicator 
} from "react-native";
import { getMovieDetails, imageLink } from "../api/movies"; // تأكد من المسار الصحيح

const { width } = Dimensions.get('window');

export default function Details({ route, navigation }) {
    // جلب الـ ID من شاشة Home
    const { id } = route.params; 
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDetails(id);
    }, [id]);

    const fetchDetails = async (movieId) => {
        try {
            const detailsRes = await getMovieDetails(movieId);
            setMovie(detailsRes.data);
            navigation.setOptions({ title: detailsRes.data.title }); // تحديث عنوان الشريط العلوي
        } catch (error) {
            console.error("Details API Error:", error.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={[styles.container, styles.loading]}>
                <ActivityIndicator size="large" color="#FFD700" />
                <Text style={styles.loadingText}>Loading Details...</Text>
            </View>
        );
    }

    if (!movie) {
        return (
            <View style={[styles.container, styles.loading]}>
                <Text style={styles.loadingText}>No details found.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <Image
                source={{ uri: imageLink(movie.backdrop_path, 'w780') || imageLink(movie.poster_path, 'w780') }}
                style={styles.backdropImage}
            />

            <View style={styles.detailsBox}>
                <Text style={styles.title}>{movie.title}</Text>
                
                <View style={styles.infoRow}>
                    <Text style={styles.infoText}>⭐ {movie.vote_average.toFixed(1)} / 10</Text>
                    <Text style={styles.infoText}> | </Text>
                    <Text style={styles.infoText}>📅 {movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}</Text>
                    <Text style={styles.infoText}> | </Text>
                    <Text style={styles.infoText}>⏳ {movie.runtime} min</Text>
                </View>

                {movie.genres && movie.genres.length > 0 && (
                    <Text style={styles.genres}>
                        {movie.genres.map(g => g.name).join(' • ')}
                    </Text>
                )}

                <Text style={styles.overviewHeader}>Overview</Text>
                <Text style={styles.overviewText}>{movie.overview}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
    },
    loading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: '#fff',
        marginTop: 10,
        fontSize: 16,
    },
    backdropImage: {
        width: width,
        height: width * 9 / 16, // نسبة العرض إلى الارتفاع 16:9
        resizeMode: 'cover',
    },
    detailsBox: {
        padding: 15,
    },
    title: {
        color: "#fff",
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 8,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    infoText: {
        color: "#aaa",
        fontSize: 16,
    },
    genres: {
        color: '#FFD700',
        fontSize: 16,
        fontStyle: 'italic',
        marginBottom: 15,
    },
    overviewHeader: {
        color: "#fff",
        fontSize: 20,
        fontWeight: '600',
        marginTop: 10,
        marginBottom: 5,
    },
    overviewText: {
        color: "#ccc",
        fontSize: 16,
        lineHeight: 24,
    },
});