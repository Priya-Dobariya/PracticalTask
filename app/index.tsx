// app/index.tsx (Login)
import { login } from '@/store/authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { token, loading, error } = useAppSelector(state => state.auth);
  const [email, setEmail] = useState('testpracticaluser001@mailinator.com');
  const [password, setPassword] = useState('Test@123');

  useEffect(() => {
    if (token) {
      router.replace('/(tabs)');
    }
  }, [token, router]);

  const handleSubmit = () => {
    if (email && password && !loading) {
      dispatch(login({ email, password }));
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Text style={styles.logo}>Plīē</Text>
        <View style={styles.card}>
          <View style={styles.placeholder} />
          <View style={styles.form}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="email@email.com"
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="Password"
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit} disabled={loading}>
              <Text style={styles.primaryText}>{loading ? 'Signing in…' : 'Sign In'}</Text>
            </TouchableOpacity>
            <Text style={styles.secondaryText}>Not a member? <Text style={styles.link}>Sign Up Here</Text></Text>
            <View style={styles.socialRow}>
              <Text style={styles.socialLabel}>or sign in with</Text>
              <View style={styles.socialButtons}>
                <Ionicons name="logo-google" size={20} color="#000" />
                <Ionicons name="logo-apple" size={20} color="#000" />
                <Ionicons name="logo-facebook" size={20} color="#000" />
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f4f4' },
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  logo: { fontSize: 48, fontWeight: '600', textAlign: 'center', marginBottom: 24 },
  card: { backgroundColor: '#fff', borderRadius: 32, padding: 24, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 20 },
  placeholder: {
    height: 140,
    backgroundColor: '#e9ecef',
    borderRadius: 24,
    marginBottom: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  form: { gap: 12 },
  label: { fontSize: 14, fontWeight: '500', color: '#6c757d' },
  input: {
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    fontSize: 16,
  },
  primaryButton: {
    backgroundColor: '#1fbe6c',
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondaryText: { textAlign: 'center', color: '#6c757d', marginTop: 8 },
  link: { color: '#1fbe6c', fontWeight: '600' },
  socialRow: { alignItems: 'center', marginTop: 24, gap: 8 },
  socialLabel: { fontSize: 13, color: '#adb5bd' },
  socialButtons: { flexDirection: 'row', gap: 16 },
  error: { color: '#d03030', fontSize: 13 },
});