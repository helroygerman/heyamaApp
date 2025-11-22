import Constants from 'expo-constants';

export const API_URL = Constants.expoConfig?.extra?.apiUrl 
  ?? __DEV__ 
    ? 'http://192.168.137.78:3000'   // ← change avec ton IP locale
    : 'https://ton-domaine.com';

export const SOCKET_URL = API_URL;