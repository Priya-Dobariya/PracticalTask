// app/(tabs)/profile.tsx
import { logout } from '@/store/authSlice';
import { clearFavorites } from '@/store/favoritesSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { userName } = useAppSelector(state => state.auth);

  const handleLogout = () => {
    dispatch(clearFavorites());
    dispatch(logout());
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.avatar}>{userName ? userName[0] : 'U'}</Text>
        <Text style={styles.name}>{userName || 'Dancer'}</Text>
        <TouchableOpacity style={styles.button} onPress={handleLogout}>
          <Text style={styles.buttonText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa' },
  container: { alignItems: 'center', gap: 16 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#1fbe6c',
    color: '#fff',
    fontSize: 40,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
    paddingTop: 20,
  },
  name: { fontSize: 22, fontWeight: '600' },
  button: {
    marginTop: 16,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#ff6b6b',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
});