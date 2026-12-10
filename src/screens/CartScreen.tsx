import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useShop } from '../context/ShopContext';

export const CartScreen: React.FC = () => {
    const { cartItems, totalPrice, updateQty, placeOrder } = useShop();

    const handleCheckout = () => {
        placeOrder();
        Alert.alert(
            'Замовлення оформлено',
            'Ваше замовлення успішно створено. Переглянути деталі можна у розділі «Мої замовлення».'
        );
    };

    if (cartItems.length === 0) {
        return (
            <View style={styles.empty}>
                <Ionicons name="cart-outline" size={56} color="#9CA3AF" />
                <Text style={styles.emptyText}>Кошик порожній</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={cartItems}
                keyExtractor={(item) => String(item.productId)}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Ionicons name={item.icon} size={26} color="#2563EB" />
                        <View style={styles.info}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.price}>
                                {(item.price * item.quantity).toLocaleString('uk-UA')} ₴
                            </Text>
                        </View>
                        <View style={styles.controls}>
                            <Pressable style={styles.qtyBtn} onPress={() => updateQty(item.productId, -1)}>
                                <Text style={styles.qtyBtnText}>−</Text>
                            </Pressable>
                            <Text style={styles.qty}>{item.quantity}</Text>
                            <Pressable style={styles.qtyBtn} onPress={() => updateQty(item.productId, 1)}>
                                <Text style={styles.qtyBtnText}>+</Text>
                            </Pressable>
                        </View>
                    </View>
                )}
            />

            <View style={styles.footer}>
                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Разом:</Text>
                    <Text style={styles.totalValue}>{totalPrice.toLocaleString('uk-UA')} ₴</Text>
                </View>
                <Pressable style={styles.checkoutBtn} onPress={handleCheckout}>
                    <Text style={styles.checkoutText}>Оформити замовлення</Text>
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F4F6' },
    empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
    emptyText: { fontSize: 16, color: '#6B7280' },
    list: { padding: 12, gap: 10 },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 14,
        borderRadius: 12,
        gap: 12,
    },
    info: { flex: 1 },
    title: { fontSize: 15, fontWeight: '600', color: '#111827' },
    price: { fontSize: 14, color: '#2563EB', fontWeight: '600', marginTop: 2 },
    controls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    qtyBtn: {
        width: 30,
        height: 30,
        borderRadius: 8,
        backgroundColor: '#E5E7EB',
        alignItems: 'center',
        justifyContent: 'center',
    },
    qtyBtnText: { fontSize: 18, fontWeight: '600', color: '#111827' },
    qty: { fontSize: 15, fontWeight: '600', minWidth: 18, textAlign: 'center' },
    footer: { backgroundColor: '#FFFFFF', padding: 16, borderTopWidth: 1, borderColor: '#E5E7EB' },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    totalLabel: { fontSize: 16, color: '#4B5563' },
    totalValue: { fontSize: 18, fontWeight: '700', color: '#111827' },
    checkoutBtn: {
        backgroundColor: '#16A34A',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    checkoutText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});