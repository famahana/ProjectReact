import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useShop } from '../context/ShopContext';

export const OrdersScreen: React.FC = () => {
    const { orders } = useShop();

    if (orders.length === 0) {
        return (
            <View style={styles.empty}>
                <Text style={styles.emptyText}>Історія замовлень поки порожня</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={orders}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
                <View style={styles.card}>
                    <View style={styles.top}>
                        <Text style={styles.orderId}>Замовлення #{item.id}</Text>
                        <Text style={styles.date}>{item.createdAt}</Text>
                    </View>
                    <Text style={styles.meta}>Товарів: {item.itemsCount} шт.</Text>
                    <Text style={styles.total}>{item.total.toLocaleString('uk-UA')} ₴</Text>
                </View>
            )}
        />
    );
};

const styles = StyleSheet.create({
    empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    emptyText: { fontSize: 16, color: '#6B7280' },
    list: { padding: 12, gap: 10 },
    card: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12 },
    top: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
    orderId: { fontSize: 16, fontWeight: '700', color: '#111827' },
    date: { fontSize: 13, color: '#6B7280' },
    meta: { fontSize: 14, color: '#4B5563', marginBottom: 4 },
    total: { fontSize: 16, fontWeight: '700', color: '#16A34A' },
});