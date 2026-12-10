import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const AboutScreen: React.FC = () => (
    <View style={styles.container}>
        <Text style={styles.title}>TechStore</Text>
        <Text style={styles.text}>
            Магазин сучасної електроніки, аудіотехніки та аксесуарів. Обирайте товари за категоріями,
            додавайте до кошика та відстежуйте історію своїх покупок у зручному мобільному застосунку.
        </Text>
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#FFFFFF' },
    title: { fontSize: 20, fontWeight: '700', marginBottom: 8, color: '#111827' },
    text: { fontSize: 15, lineHeight: 22, color: '#4B5563' },
});