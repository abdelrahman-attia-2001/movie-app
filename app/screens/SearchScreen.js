// app/screens/SearchScreen.js

import React, { useState, useCallback } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    FlatList, 
    TouchableOpacity, 
    Image, 
    StyleSheet, 
    ActivityIndicator,
    Dimensions 
} from 'react-native';
import { searchMovies, imageLink } from '../api/movies'; 
// تأكد من مسار الاستيراد الصحيح لملف api/movies.js

const { width } = Dimensions.get('window');

// مكون يعرض عنصر البحث الواحد
const SearchResultItem = ({ movie, navigation }) => (
    <TouchableOpacity
        style={styles.resultItem}
        onPress={() => navigation.navigate("Details", { id: movie.id, title: movie.title })}
    >
        <Image
            source={{ uri: imageLink(movie.poster_path, 'w185') }}
            style={styles.poster}
        />
        <View style={styles.infoContainer}>
            <Text style={styles.movieTitle} numberOfLines={2}>{movie.title}</Text>
            {movie.release_date && (
                <Text style={styles.releaseDate}>
                    {movie.release_date.substring(0, 4)}
                </Text>
            )}
            <Text style={styles.rating}>⭐ {movie.vote_average.toFixed(1)}</Text>
        </View>
    </TouchableOpacity>
);


export default function SearchScreen({ navigation }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false); // لتتبع ما إذا تم البحث بالفعل

    // دالة للبحث مع تأخير بسيط (debounce) لتحسين الأداء
    const handleSearch = useCallback(async (text) => {
        setQuery(text);
        if (text.length > 2) {
            setLoading(true);
            setSearched(true);
            try {
                const response = await searchMovies(text);
                setResults(response.data.results);
            } catch (error) {
                console.error("Search API Error:", error.message);
                setResults([]);
            } finally {
                setLoading(false);
            }
        } else if (text.length === 0) {
            setResults([]);
            setSearched(false);
        }
    }, []);

    const renderEmptyComponent = () => {
        if (!searched) {
            return <Text style={styles.emptyText}>ابدأ بكتابة اسم فيلم للبحث...</Text>;
        }
        if (!loading && searched && results.length === 0) {
             return <Text style={styles.emptyText}>لم يتم العثور على نتائج لـ "{query}"</Text>;
        }
        return null;
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.searchInput}
                placeholder="ابحث عن الأفلام..."
                placeholderTextColor="#888"
                onChangeText={handleSearch}
                value={query}
            />

            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#FFD700" />
                </View>
            ) : (
                <FlatList
                    data={results}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => <SearchResultItem movie={item} navigation={navigation} />}
                    ListEmptyComponent={renderEmptyComponent}
                    contentContainerStyle={styles.listContainer}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#111',
        paddingTop: 10,
    },
    searchInput: {
        height: 50,
        backgroundColor: '#333',
        marginHorizontal: 10,
        marginBottom: 15,
        borderRadius: 8,
        paddingHorizontal: 15,
        color: '#fff',
        fontSize: 16,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContainer: {
        paddingHorizontal: 10,
    },
    resultItem: {
        flexDirection: 'row',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    poster: {
        width: width * 0.2, // حوالي 20% من عرض الشاشة
        height: width * 0.2 * 1.5,
        borderRadius: 6,
        marginRight: 15,
    },
    infoContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    movieTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    releaseDate: {
        color: '#aaa',
        fontSize: 14,
        marginTop: 4,
    },
    rating: {
        color: '#FFD700',
        fontSize: 14,
        fontWeight: '500',
        marginTop: 4,
    },
    emptyText: {
        color: '#888',
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
    }
});