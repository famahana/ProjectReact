import React from 'react';
import { createDrawerNavigator, DrawerToggleButton } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { CatalogStackParamList, MainTabParamList, RootDrawerParamList } from '../types';
import { useShop } from '../context/ShopContext';
import { CatalogScreen } from '../screens/CatalogScreen';
import { ProductDetailsScreen } from '../screens/ProductDetailsScreen';
import { CartScreen } from '../screens/CartScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { AboutScreen } from '../screens/AboutScreen';

const Stack = createNativeStackNavigator<CatalogStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const Drawer = createDrawerNavigator<RootDrawerParamList>();

function CatalogStackNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerTintColor: '#111827',
                headerStyle: { backgroundColor: '#FFFFFF' },
            }}
        >
            <Stack.Screen
                name="CatalogList"
                component={CatalogScreen}
                options={{
                    title: 'Каталог',
                    headerLeft: () => <DrawerToggleButton tintColor="#111827" />,
                }}
            />
            <Stack.Screen
                name="ProductDetails"
                component={ProductDetailsScreen}
                options={{ title: 'Про товар' }}
            />
        </Stack.Navigator>
    );
}

function MainTabNavigator() {
    const { totalCount } = useShop();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarActiveTintColor: '#2563EB',
                tabBarInactiveTintColor: '#6B7280',
                headerLeft: () => <DrawerToggleButton tintColor="#111827" />,
                tabBarIcon: ({ color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap = 'grid-outline';
                    if (route.name === 'CatalogTab') iconName = 'grid-outline';
                    if (route.name === 'CartTab') iconName = 'cart-outline';
                    if (route.name === 'ProfileTab') iconName = 'person-outline';
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen
                name="CatalogTab"
                component={CatalogStackNavigator}
                options={{
                    title: 'Каталог',
                    headerShown: false,
                }}
            />
            <Tab.Screen
                name="CartTab"
                component={CartScreen}
                options={{
                    title: 'Кошик',
                    tabBarBadge: totalCount > 0 ? totalCount : undefined,
                }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileScreen}
                options={{ title: 'Профіль' }}
            />
        </Tab.Navigator>
    );
}

export function AppNavigator() {
    return (
        <Drawer.Navigator
            screenOptions={{
                drawerActiveTintColor: '#2563EB',
                drawerInactiveTintColor: '#374151',
            }}
        >
            <Drawer.Screen
                name="ShopMain"
                component={MainTabNavigator}
                options={{
                    title: 'Магазин',
                    headerShown: false,
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="storefront-outline" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="Orders"
                component={OrdersScreen}
                options={{
                    title: 'Мої замовлення',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="receipt-outline" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="About"
                component={AboutScreen}
                options={{
                    title: 'Про магазин',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="information-circle-outline" size={size} color={color} />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
}