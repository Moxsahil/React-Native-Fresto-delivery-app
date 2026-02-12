import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, Address, Order, User, MenuItem } from '../types';
import { DEFAULT_ADDRESS, SAMPLE_ORDER } from '../constants/mockData';
import {
  loginAPI,
  signupAPI,
  googleLoginAPI,
  logoutLocal,
} from '../services/auth';

type LocationStatus = 'idle' | 'loading' | 'granted' | 'denied' | 'error';

interface AppState {
  // Auth
  isAuthenticated: boolean;
  user: User | null;
  authLoading: boolean;
  authError: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, phone: string, email: string, password: string) => Promise<void>;
  googleLogin: (idToken: string) => Promise<void>;
  logout: () => void;
  clearAuthError: () => void;
  setUser: (user: User) => void;

  // Address
  currentAddress: Address;
  addresses: Address[];
  setCurrentAddress: (address: Address) => void;
  addAddress: (address: Address) => void;
  removeAddress: (addressId: string) => void;
  updateAddress: (address: Address) => void;

  // Location
  locationStatus: LocationStatus;
  setLocationStatus: (status: LocationStatus) => void;

  // Cart
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItemQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartRestaurant: () => string | null;

  // Orders
  orders: Order[];
  activeOrder: Order | null;
  placeOrder: (tip: number, promoCode?: string) => void;
  setActiveOrder: (order: Order | null) => void;

  // Delivery mode
  deliveryMode: 'Delivery' | 'Pickup';
  setDeliveryMode: (mode: 'Delivery' | 'Pickup') => void;

  // Favorites
  favoriteRestaurants: string[];
  toggleFavorite: (restaurantId: string) => void;

  // Search
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth
      isAuthenticated: false,
      user: null,
      authLoading: false,
      authError: null,
      login: async (email: string, password: string) => {
        set({ authLoading: true, authError: null });
        try {
          const { user } = await loginAPI(email, password);
          set({
            isAuthenticated: true,
            authLoading: false,
            user: {
              id: user.id,
              name: user.name || '',
              email: user.email,
              phone: user.phone || '',
              avatar: user.avatar || undefined,
              addresses: [DEFAULT_ADDRESS],
              defaultAddressId: '1',
            },
          });
        } catch (error: any) {
          set({ authLoading: false, authError: error.message || 'Login failed' });
          throw error;
        }
      },
      signup: async (name: string, phone: string, email: string, password: string) => {
        set({ authLoading: true, authError: null });
        try {
          const { user } = await signupAPI(name, phone, email, password);
          set({
            isAuthenticated: true,
            authLoading: false,
            user: {
              id: user.id,
              name: user.name || name,
              email: user.email,
              phone: user.phone || phone,
              avatar: user.avatar || undefined,
              addresses: [DEFAULT_ADDRESS],
              defaultAddressId: '1',
            },
          });
        } catch (error: any) {
          set({ authLoading: false, authError: error.message || 'Sign up failed' });
          throw error;
        }
      },
      googleLogin: async (idToken: string) => {
        set({ authLoading: true, authError: null });
        try {
          const { user } = await googleLoginAPI(idToken);
          set({
            isAuthenticated: true,
            authLoading: false,
            user: {
              id: user.id,
              name: user.name || '',
              email: user.email,
              phone: user.phone || '',
              avatar: user.avatar || undefined,
              addresses: [DEFAULT_ADDRESS],
              defaultAddressId: '1',
            },
          });
        } catch (error: any) {
          set({ authLoading: false, authError: error.message || 'Google login failed' });
          throw error;
        }
      },
      logout: () => {
        logoutLocal();
        set({ isAuthenticated: false, user: null, authError: null });
      },
      clearAuthError: () => set({ authError: null }),
      setUser: (user: User) => set({ user }),

      // Address
      currentAddress: DEFAULT_ADDRESS,
      addresses: [DEFAULT_ADDRESS],
      setCurrentAddress: (address: Address) => set({ currentAddress: address }),
      addAddress: (address: Address) =>
        set((state) => ({ addresses: [...state.addresses, address] })),
      removeAddress: (addressId: string) =>
        set((state) => {
          const remaining = state.addresses.filter((a) => a.id !== addressId);
          return {
            addresses: remaining.length > 0 ? remaining : [DEFAULT_ADDRESS],
            currentAddress:
              state.currentAddress.id === addressId
                ? remaining[0] || DEFAULT_ADDRESS
                : state.currentAddress,
          };
        }),
      updateAddress: (address: Address) =>
        set((state) => ({
          addresses: state.addresses.map((a) => (a.id === address.id ? address : a)),
          currentAddress:
            state.currentAddress.id === address.id ? address : state.currentAddress,
        })),

      // Location
      locationStatus: 'idle',
      setLocationStatus: (status: LocationStatus) => set({ locationStatus: status }),

      // Cart
      cartItems: [],
      addToCart: (item: CartItem) =>
        set((state) => ({ cartItems: [...state.cartItems, item] })),
      removeFromCart: (itemId: string) =>
        set((state) => ({
          cartItems: state.cartItems.filter((i) => i.id !== itemId),
        })),
      updateCartItemQuantity: (itemId: string, quantity: number) =>
        set((state) => ({
          cartItems: state.cartItems.map((i) =>
            i.id === itemId ? { ...i, quantity } : i
          ),
        })),
      clearCart: () => set({ cartItems: [] }),
      getCartTotal: () => {
        const { cartItems } = get();
        return cartItems.reduce((sum, item) => sum + item.totalPrice * item.quantity, 0);
      },
      getCartRestaurant: () => {
        const { cartItems } = get();
        return cartItems.length > 0 ? cartItems[0].restaurantName : null;
      },

      // Orders
      orders: [],
      activeOrder: null,
      placeOrder: (tip: number, promoCode?: string) => {
        const { cartItems, currentAddress, clearCart } = get();
        const subtotal = cartItems.reduce(
          (sum, item) => sum + item.totalPrice * item.quantity,
          0
        );
        const deliveryFee = 2.09;
        const taxes = subtotal * 0.13;
        const discount = promoCode ? 5.0 : 0;
        const total = subtotal + deliveryFee + taxes + tip - discount;

        const order: Order = {
          id: `ORD-${Date.now()}`,
          restaurantName: cartItems[0]?.restaurantName || 'Restaurant',
          restaurantAddress: '351 College St.',
          items: [...cartItems],
          subtotal: parseFloat(subtotal.toFixed(2)),
          deliveryFee,
          taxes: parseFloat(taxes.toFixed(2)),
          tip,
          discount,
          total: parseFloat(total.toFixed(2)),
          status: 'placed',
          estimatedTime: '27 - 37 minutes',
          placedAt: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          }),
          deliveryAddress: `${currentAddress.street}, ${currentAddress.city}, ${currentAddress.province}`,
          courierName: 'Rohit',
        };

        set((state) => ({
          orders: [order, ...state.orders],
          activeOrder: order,
        }));
        clearCart();
      },
      setActiveOrder: (order: Order | null) => set({ activeOrder: order }),

      // Delivery mode
      deliveryMode: 'Delivery',
      setDeliveryMode: (mode: 'Delivery' | 'Pickup') => set({ deliveryMode: mode }),

      // Favorites
      favoriteRestaurants: [],
      toggleFavorite: (restaurantId: string) =>
        set((state) => ({
          favoriteRestaurants: state.favoriteRestaurants.includes(restaurantId)
            ? state.favoriteRestaurants.filter((id) => id !== restaurantId)
            : [...state.favoriteRestaurants, restaurantId],
        })),

      // Search
      recentSearches: [],
      addRecentSearch: (query: string) =>
        set((state) => ({
          recentSearches: [
            query,
            ...state.recentSearches.filter((s) => s !== query),
          ].slice(0, 10),
        })),
      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: 'skip-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        currentAddress: state.currentAddress,
        addresses: state.addresses,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        favoriteRestaurants: state.favoriteRestaurants,
        recentSearches: state.recentSearches,
        deliveryMode: state.deliveryMode,
      }),
    }
  )
);
