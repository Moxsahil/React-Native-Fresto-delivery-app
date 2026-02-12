import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { useStore } from '../store/useStore';
import { setToken } from '../services/api';
import { DEFAULT_ADDRESS } from '../constants/mockData';

// Backend URL — use your machine's LAN IP so the phone can reach it
const API_BASE = 'http://192.168.1.2:3000';

export function useGoogleAuth(onSuccess: () => void) {
  const clearAuthError = useStore((state) => state.clearAuthError);

  const promptAsync = async () => {
    clearAuthError();

    // URL the backend will redirect back to after Google auth completes
    const returnUrl = Linking.createURL('auth');

    // Open browser → our backend → Google consent → backend callback → redirect to app
    const result = await WebBrowser.openAuthSessionAsync(
      `${API_BASE}/api/auth/google/mobile?returnUrl=${encodeURIComponent(returnUrl)}`,
      returnUrl,
    );

    if (result.type === 'success' && result.url) {
      const parsed = Linking.parse(result.url);
      const token = parsed.queryParams?.token as string | undefined;
      const userParam = parsed.queryParams?.user as string | undefined;
      const error = parsed.queryParams?.error as string | undefined;

      if (error) {
        useStore.setState({ authError: 'Google authentication failed' });
        return;
      }

      if (token && userParam) {
        await setToken(token);
        const userData = JSON.parse(decodeURIComponent(userParam));
        useStore.setState({
          isAuthenticated: true,
          authLoading: false,
          user: {
            id: userData.id,
            name: userData.name || '',
            email: userData.email,
            phone: userData.phone || '',
            avatar: userData.avatar || undefined,
            addresses: [DEFAULT_ADDRESS],
            defaultAddressId: '1',
          },
        });
        onSuccess();
      }
    }
  };

  return {
    promptAsync,
    isReady: true,
  };
}
