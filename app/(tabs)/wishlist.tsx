import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, FlatList, Image, Text, StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { products, Product } from '../../utils/index';
import { useApp } from '../../context/AppContext';

const Wishlist: React.FC = () => {
  const router = useRouter();
  const { wishlistIds, toggleWishlist } = useApp();
  const [searchText, setSearchText] = useState<string>('');

  const wishlistProducts = products.filter(
    (p) => wishlistIds.includes(p.id) && p.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const filtered = wishlistProducts;

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity style={styles.productContainer} onPress={() => router.push(`/product/${item.id}`)}>
      <Image source={item.image} style={styles.productImage} />
      <TouchableOpacity style={styles.heartButton} onPress={() => toggleWishlist(item.id)}>
        <FontAwesome name="heart" size={16} color="#b91c1c" />
      </TouchableOpacity>
      <View style={styles.productDetails}>
        <Text style={styles.productTitle}>{item.title}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text className="font-bold text-lg mt-16 ml-4 mb-2">Wishlist</Text>
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search wishlist..."
            value={searchText}
            onChangeText={setSearchText}
          />
          <TouchableOpacity style={styles.searchButton}>
            <FontAwesome name="search" size={24} color="#c9a84c" />
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.flatListContent}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 60 }}>
            <FontAwesome name="heart-o" size={56} color="#e5e7eb" />
            <Text style={{ color: '#9ca3af', marginTop: 16, fontSize: 16 }}>No items in your wishlist yet</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f7f4' } as ViewStyle,
  searchContainer: { paddingHorizontal: 16, paddingTop: 8 } as ViewStyle,
  searchBox: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 } as ViewStyle,
  searchInput: {
    flex: 1, height: 40, borderWidth: 1, borderColor: '#d1d5db',
    borderRadius: 9999, paddingHorizontal: 16,
  } as TextStyle,
  searchButton: { padding: 8 } as ViewStyle,
  productContainer: {
    width: '50%', backgroundColor: '#f3f4f6', borderRadius: 8,
    overflow: 'hidden', marginBottom: 16, marginHorizontal: 2,
  } as ViewStyle,
  productImage: { width: '100%', height: 144 } as ImageStyle,
  heartButton: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: 'white', borderRadius: 999, padding: 6,
  } as ViewStyle,
  productDetails: { padding: 12 } as ViewStyle,
  productTitle: { fontWeight: 'bold', color: '#1f2937' } as TextStyle,
  productPrice: { color: '#c9a84c' } as TextStyle,
  flatListContent: {
    paddingHorizontal: 16, paddingBottom: 100, justifyContent: 'space-between',
  } as ViewStyle,
});

export default Wishlist;
