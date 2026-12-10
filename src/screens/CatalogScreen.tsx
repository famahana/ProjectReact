import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { CatalogStackParamList, Product } from '../types';
import { getProducts } from '../db/database';
import { useShop } from '../context/ShopContext';

type Props = NativeStackScreenProps<CatalogStackParamList, 'CatalogList'>;

const CATEGORIES = ['Усі', 'Аудіо', 'Периферія', 'Гаджети'];

export const CatalogScreen: React.FC<Props> = ({ navigation }) => {
    const [selectedCategory, setSelectedCategory] = useState('Усі');
    const [products, setProducts] = useState<Product[]>([]);
    const { addItem } = useShop();

    useEffect(() => {
        setProducts(getProducts(selectedCategory));
    }, [selectedCategory]);

    return (
        <View style={styles.container}>
            <View style={styles.categories}>
                {CATEGORIES.map((cat) => {
                    const active = cat === selectedCategory;
                    return (
                        <Pressable
                            key={cat}
                            onPress={() => setSelectedCategory(cat)}
                            style={[styles.chip, active && styles.chipActive]}
                        >
                            <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat}</Text>
                        </Pressable>
                    );
                })}
            </View>

            <FlatList
                data={products}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <Pressable
                        style={styles.card}
                        onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
                    >
                        <View style={styles.iconBox}>
                            <Ionicons name={item.icon} size={28} color="#2563EB" />
                        </View>
                        <View style={styles.info}>
                            <Text style={styles.category}>{item.category}</Text>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.price}>{item.price.toLocaleString('uk-UA')} ₴</Text>
                        </View>
                        <Pressable style={styles.addBtn} onPress={() => addItem(item.id)}>
                            <Ionicons name="add" size={22} color="#FFFFFF" />
                        </Pressable>
                    </Pressable>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F4F6' },
    categories: { flexDirection: 'row', padding: 12, gap: 8, backgroundColor: '#FFFFFF' },
    chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: '#E5E7EB' },
    chipActive: { backgroundColor: '#2563EB' },
    chipText: { fontSize: 13, color: '#374151', fontWeight: '500' },
    chipTextActive: { color: '#FFFFFF' },
    list: { padding: 12, gap: 10 },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 14,
        borderRadius: 12,
        gap: 12,
    },
    iconBox: {
        width: 52,
        height: 52,
        borderRadius: 10,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    info: { flex: 1 },
    category: { fontSize: 12, color: '#6B7280' },
    title: { fontSize: 16, fontWeight: '600', color: '#111827', marginVertical: 2 },
    price: { fontSize: 15, fontWeight: '700', color: '#2563EB' },
    addBtn: {
        width: 38,
        height: 38,
        borderRadius: 10,
        backgroundColor: '#2563EB',
        alignItems: 'center',
        justifyContent: 'center',
    },
});