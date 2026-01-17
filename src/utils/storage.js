import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  USER: '@blogapp/user'
};

export async function saveUserToStorage(user) {
  await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
}

export async function getUserFromStorage() {
  const raw = await AsyncStorage.getItem(KEYS.USER);
  return raw ? JSON.parse(raw) : null;
}

export async function clearUserStorage() {
  await AsyncStorage.removeItem(KEYS.USER);
}
