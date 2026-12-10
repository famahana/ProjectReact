import { NavigatorScreenParams } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export type IconName = keyof typeof Ionicons.glyphMap;

export interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
    description: string;
    icon: IconName;
}

export interface CartItem {
    productId: number;
    title: string;
    price: number;
    quantity: number;
    icon: IconName;
}

export interface Order {
    id: number;
    total: number;
    itemsCount: number;
    createdAt: string;
}

export type CatalogStackParamList = {
    CatalogList: undefined;
    ProductDetails: { productId: number };
};

export type MainTabParamList = {
    CatalogTab: NavigatorScreenParams<CatalogStackParamList>;
    CartTab: undefined;
    ProfileTab: undefined;
};

export type RootDrawerParamList = {
    ShopMain: NavigatorScreenParams<MainTabParamList>;
    Orders: undefined;
    About: undefined;
};