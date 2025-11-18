// app/(tabs)/events.tsx
import { EventCard } from '@/components/event-card';
import { loadEvents } from '@/store/eventsSlice';
import { toggleFavorite } from '@/store/favoritesSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import React from 'react';
import { FlatList, RefreshControl, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function EventsScreen() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(state => state.events);
  const { ids } = useAppSelector(state => state.favorites);
  const token = useAppSelector(state => state.auth.token);
  const loginData = useAppSelector(state => state.auth);

  const onRefresh = () => {
    if (token) {
      dispatch(loadEvents({ token }));
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={items}
        keyExtractor={item => String(item.id)}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} />}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            isFavorite={ids.includes(item.id)}
            onToggleFavorite={() => dispatch(toggleFavorite(item.id))}
          />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.heading}>{'Hello'} {loginData?.userName}{'!'}</Text>
            <Text style={styles.caption}>Browse every upcoming experience</Text>
          </View>
        }
        ListEmptyComponent={
          !loading ? <Text style={styles.empty}>{error ?? 'Events unavailable'}</Text> : null
        }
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
  empty: { marginTop: 48, textAlign: 'center', color: '#adb5bd' },
});