import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { CatalogStackParamList } from '../types';
import { getProductById } from '../db/database';
import { useShop } from '../context/ShopContext';

type Props = NativeStackScreenProps<CatalogStackParamList, 'ProductDetails'>;

export const ProductDetailsScreen: React.FC<Props> = ({ route }) => {
    const product = getProductById(route.params.productId);
    const { addItem } = useShop();

    if (!product) {
        return (
            <View style={styles.center}>
                <Text>Товар не знайдено</Text>
            </View>
        );
    }

    const handleBuy = () => {
        addItem(product.id);
        Alert.alert('Готово', `${product.title} додано до кошика`);
    };

    return (
        <View style={styles.container}>
            <View style={styles.hero}>
                <Ionicons name={product.icon} size={72} color="#2563EB" />
            </View>
            <Text style={styles.category}>{product.category}</Text>
            <Text style={styles.title}>{product.title}</Text>
            <Text style={styles.price}>{product.price.toLocaleString('uk-UA')} ₴</Text>
            <Text style={styles.desc}>{product.description}</Text>

            <Pressable style={styles.button} onPress={handleBuy}>
                <Text style={styles.buttonText}>Додати до кошика</Text>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#FFFFFF' },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    hero: {
        height: 180,
        borderRadius: 16,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    category: { fontSize: 13, color: '#6B7280', marginBottom: 4 },
    title: { fontSize: 24, fontWeight: '700', color: '#111827' },
    price: { fontSize: 20, fontWeight: '700', color: '#2563EB', marginVertical: 10 },
    desc: { fontSize: 15, lineHeight: 22, color: '#4B5563', flex: 1 },
    button: {
        backgroundColor: '#2563EB',
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});