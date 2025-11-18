// app/(tabs)/index.tsx  (Search tab)
import { EventCard } from '@/components/event-card';
import { loadEvents } from '@/store/eventsSlice';
import { toggleFavorite } from '@/store/favoritesSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput
} from 'react-native';

export default function SearchScreen() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector(state => state.events);
  const { ids } = useAppSelector(state => state.favorites);
  const { token, userName } = useAppSelector(state => state.auth);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (token) {
      dispatch(loadEvents({ token }));
    }
  }, [dispatch, token]);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const lower = query.toLowerCase();
    return items.filter(event => event.title.toLowerCase().includes(lower));
  }, [items, query]);

  const onRefresh = () => {
    if (token) {
      dispatch(loadEvents({ token }));
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} />}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            isFavorite={ids.includes(item.id)}
            onToggleFavorite={() => dispatch(toggleFavorite(item.id))}
          />
        )}
        ListHeaderComponent={
          <>
            <Text style={styles.heading}>Hello {userName || 'Dancer'}!</Text>
            <Text style={styles.subheading}>Are you ready to dance?</Text>
            <TextInput
              placeholder="Search events, genres, cities…"
              style={styles.search}
              value={query}
              onChangeText={setQuery}
            />
          </>
        }
        ListEmptyComponent={!loading ? <Text style={styles.empty}>No events yet</Text> : null}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f9fa' },
  listContent: { padding: 16 },
  heading: { fontSize: 26, fontWeight: '700', marginBottom: 4 },
  subheading: { fontSize: 16, color: '#6c757d', marginBottom: 16 },
  search: {
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  empty: { textAlign: 'center', color: '#adb5bd', marginTop: 64 },
});