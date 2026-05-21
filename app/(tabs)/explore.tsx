import { EvilIcons, Ionicons, Octicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, FlatList, Image, Text, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { products, Product } from '../../utils/index';
import { useApp } from '../../context/AppContext';

const categories = ['All', 'T-Shirts', 'Pants', 'Dress', 'Boots', 'Jackets'];

const categoryImages: Record<string, any> = {
  'All':     require('../../assets/images/one.jpg'),
  'T-Shirts':require('../../assets/images/two.jpg'),
  'Pants':   require('../../assets/images/three.jpg'),
  'Dress':   require('../../assets/images/one.jpg'),
  'Boots':   require('../../assets/images/two.jpg'),
  'Jackets': require('../../assets/images/three.jpg'),
};

const Explore = () => {
  const router = useRouter();
  const { cartCount, toggleWishlist, isInWishlist } = useApp();
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity style={styles.productContainer} onPress={() => router.push(`/product/${item.id}`)}>
      <Image source={item.image} style={styles.productImage} />
      <TouchableOpacity
        style={styles.heartBtn}
        onPress={() => toggleWishlist(item.id)}
      >
        <Ionicons
          name={isInWishlist(item.id) ? 'heart' : 'heart-outline'}
          size={18}
          color={isInWishlist(item.id) ? '#b91c1c' : '#9ca3af'}
        />
      </TouchableOpacity>
      <View style={styles.productDetails}>
        <Text style={styles.productTitle}>{item.title}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        {/* Header row */}
        <View style={styles.headerContainer}>
          <View style={styles.locationContainer}>
            <EvilIcons name="location" size={22} color="#0f172a" />
            <Text style={styles.locationText}>Mombasa, Kenya</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              style={styles.notificationContainer}
              onPress={() => router.push('/cart')}
            >
              <Ionicons name="cart-outline" size={24} color="#0f172a" />
              {cartCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.notificationContainer}
              onPress={() => Alert.alert('Notifications', 'No new notifications.')}
            >
              <Ionicons name="notifications" size={24} color="#0f172a" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search box */}
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            value={searchText}
            onChangeText={setSearchText}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchButton}>
            <Octicons name="filter" size={22} color="#0f172a" />
          </TouchableOpacity>
        </View>

        {/* Promo card */}
        <View style={styles.cardContainer}>
          <Image source={require('../../assets/images/one.jpg')} style={styles.cardImage} />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>New Collection</Text>
            <Text style={styles.cardDescription}>Discount 50% for the first transaction</Text>
            <TouchableOpacity style={styles.cardButton}>
              <Text style={styles.cardButtonText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Category chips */}
        <Text style={styles.categoryTitle}>Category</Text>
        <View style={styles.categoryList}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={styles.categoryItem}
              onPress={() => setActiveCategory(cat)}
            >
              <Image
                source={categoryImages[cat]}
                style={[styles.categoryImage, activeCategory === cat && styles.categoryImageActive]}
              />
              <Text style={[styles.categoryItemText, activeCategory === cat && styles.categoryItemTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.flatListContent}
        renderItem={renderProduct}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', color: '#9ca3af', marginTop: 32 }}>
            No products found
          </Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  searchContainer: { paddingHorizontal: 16, paddingTop: 12 },
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  locationContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationText: { fontSize: 15, fontWeight: 'bold', color: '#c9a84c' },
  notificationContainer: { padding: 8 },
  searchBox: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  searchInput: {
    flex: 1, height: 42, borderWidth: 1, borderColor: '#e5e7eb',
    borderRadius: 9999, paddingHorizontal: 16, backgroundColor: '#f9fafb',
  },
  searchButton: { padding: 8, marginLeft: 8 },
  cardContainer: { flexDirection: 'row', backgroundColor: '#f8f4e8', borderRadius: 12, overflow: 'hidden', marginBottom: 16 },
  cardImage: { width: '45%', height: 180 },
  cardContent: { flex: 1, padding: 14, justifyContent: 'center' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#424242' },
  cardDescription: { marginTop: 6, fontSize: 12, color: '#757575' },
  cardButton: { backgroundColor: '#0f172a', borderRadius: 6, paddingVertical: 8, paddingHorizontal: 12, marginTop: 12 },
  cardButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  categoryTitle: { fontSize: 15, fontWeight: 'bold', color: '#111', marginBottom: 10 },
  categoryList: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  categoryItem: { alignItems: 'center', width: 60 },
  categoryImage: { width: 52, height: 52, borderRadius: 26, borderWidth: 2, borderColor: 'transparent' },
  categoryImageActive: { borderColor: '#0f172a' },
  categoryItemText: { marginTop: 4, fontSize: 11, color: '#6b7280' },
  categoryItemTextActive: { color: '#0f172a', fontWeight: 'bold' },
  productContainer: { width: '50%', backgroundColor: '#f3f4f6', borderRadius: 10, overflow: 'hidden', marginBottom: 16, marginHorizontal: 2 },
  productImage: { width: '100%', height: 150 },
  heartBtn: { position: 'absolute', top: 8, right: 8, backgroundColor: 'white', borderRadius: 999, padding: 5 },
  productDetails: { padding: 12 },
  productTitle: { fontWeight: 'bold', color: '#1f2937' },
  productPrice: { color: '#c9a84c', marginTop: 2 },
  flatListContent: { paddingHorizontal: 16, paddingBottom: 100 },
  badge: { position: 'absolute', top: -4, right: -4, backgroundColor: '#ef4444', borderRadius: 999, width: 16, height: 16, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: 'white', fontSize: 9, fontWeight: 'bold' },
});

export default Explore;
