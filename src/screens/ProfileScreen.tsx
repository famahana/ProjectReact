import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useShop } from '../context/ShopContext';

export const ProfileScreen: React.FC = () => {
    const { resetAll, orders } = useShop();

    const handleReset = () => {
        resetAll();
        Alert.alert('Дані очищено', 'Кошик та історію замовлень успішно очищено.');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.name}>Покупець</Text>
            <Text style={styles.sub}>Оформлено замовлень: {orders.length}</Text>

            <Pressable style={styles.resetBtn} onPress={handleReset}>
                <Text style={styles.resetText}>Очистити історію та кошик</Text>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#FFFFFF', gap: 10 },
    name: { fontSize: 20, fontWeight: '700', color: '#111827' },
    sub: { fontSize: 15, color: '#4B5563', marginBottom: 20 },
    resetBtn: {
        backgroundColor: '#EF4444',
        paddingVertical: 13,
        borderRadius: 10,
        alignItems: 'center',
    },
    resetText: { color: '#FFFFFF', fontWeight: '600' },
});