import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, FlatList, Image, Text, StyleSheet, ScrollView, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { products, Product } from '../../utils/index';
import { useApp } from '../../context/AppContext';

const categories = ['All', 'Pants', 'Dress', 'Boots', 'T-Shirts', 'Jackets'];

const Orders: React.FC = () => {
  const router = useRouter();
  const [searchText, setSearchText] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity style={styles.productContainer} onPress={() => router.push(`/product/${item.id}`)}>
      <Image source={item.image} style={styles.productImage} />
      <View style={styles.productDetails}>
        <Text style={styles.productTitle}>{item.title}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text className="font-bold text-lg mt-16 ml-4 mb-2">Orders</Text>
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search orders..."
            value={searchText}
            onChangeText={setSearchText}
          />
          <TouchableOpacity style={styles.searchButton}>
            <FontAwesome name="search" size={24} color="#c9a84c" />
          </TouchableOpacity>
        </View>

        {/* Category filter chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
          <View className="flex-row gap-2">
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 ${activeCategory === cat ? 'bg-navy' : 'bg-gray-100'}`}
              >
                <Text className={`text-sm font-medium ${activeCategory === cat ? 'text-white' : 'text-gray-700'}`}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.flatListContent}
        renderItem={renderItem}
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
  productDetails: { padding: 16 } as ViewStyle,
  productTitle: { fontWeight: 'bold', color: '#1f2937' } as TextStyle,
  productPrice: { color: '#c9a84c' } as TextStyle,
  flatListContent: {
    paddingHorizontal: 16, paddingBottom: 100, justifyContent: 'space-between',
  } as ViewStyle,
});

export default Orders;
