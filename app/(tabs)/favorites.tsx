// app/(tabs)/favorites.tsx
import { EventCard } from '@/components/event-card';
import { toggleFavorite } from '@/store/favoritesSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function FavoritesScreen() {
  const dispatch = useAppDispatch();
  const { ids } = useAppSelector(state => state.favorites);
  const events = useAppSelector(state => state.events.items.filter(item => ids.includes(item.id)));
  const loginData = useAppSelector(state => state.auth);

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={events}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            isFavorite
            onToggleFavorite={() => dispatch(toggleFavorite(item.id))}
          />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
        <Text style={styles.heading}>{'Hello'} {loginData?.userName}{'!'}</Text>
        <Text style={styles.caption}>Browse every upcoming experience</Text>
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>Tap the heart to save an event.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f9fa' },
  list: { padding: 16 },
  header: { marginBottom: 12 },
  heading: { fontSize: 24, fontWeight: '700' },
  caption: { color: '#6c757d' },
  empty: { textAlign: 'center', marginTop: 64, color: '#adb5bd' },
});