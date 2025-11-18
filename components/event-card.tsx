// components/event-card.tsx
import { EventItem } from '@/store/eventsSlice';
import { Feather, Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface Props {
  event: EventItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const fallbackImage = require('@/assets/images/partial-react-logo.png');

export const EventCard: React.FC<Props> = ({ event, isFavorite, onToggleFavorite }) => {
    return (
        <View style={styles.card}>
          <Image
            source={event.imageUrl ? { uri: event.imageUrl } : fallbackImage}
            style={styles.thumbnail}
            contentFit="cover"
          />
          <View style={styles.body}>
            <View style={styles.header}>
              <View>
                <Text style={styles.title}>{event.title}</Text>
                <View style={{flexDirection: 'row', gap: 25}}>

                <Text style={styles.date}>{event.startDate}</Text>
                <Text style={styles.location}>{[event.city, event.country].filter(Boolean).join(', ')}</Text>
                </View>
              </View>
              <Pressable style={styles.iconButton} hitSlop={8}>
                <Ionicons name="arrow-forward" size={16} color="#111" />
              </Pressable>
            </View>
      
            {event.tags.length > 0 && (
              <View style={styles.tags}>
                {event.tags.slice(0, 3).map(tag => (
                  <View key={`${event.id}-${tag}`} style={styles.tagChip}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            )}
      
            <View style={styles.footer}>
              <View style={styles.actions}>
                <Pressable style={styles.circleButton}>
                  <Feather name="share-2" size={16} color="#111" />
                </Pressable>
                <Pressable style={styles.circleButton} onPress={onToggleFavorite}>
                  <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={17} color="#16a34a" />
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      );
};

const formatDateRange = (start?: string, end?: string) => {
  if (!start && !end) return 'TBA';
  if (start && !end) return start;
  return `${start} – ${end}`;
};

const styles = StyleSheet.create({
    card: {
      flexDirection: 'row',
      backgroundColor: '#fff',
      padding: 12,
      borderRadius: 20,
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
      gap: 12,
      marginBottom: 16,
    },
    thumbnail: {
      width: 70,
      height: 70,
      borderRadius: 14,
    },
    body: {
      flex: 1,
      justifyContent: 'space-between',
      gap: 10,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
    },
    title: {
      fontSize: 16,
      fontWeight: '600',
      color: '#101828',
    },
    date: {
      fontSize: 11,
      color: 'green',
      marginTop: 2,
    },
    location: {
      fontSize: 12,
      color: '#98a2b3',
      marginTop: 2,
    },
    iconButton: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: '#f4f4f5',
      justifyContent: 'center',
      alignItems: 'center',
    },
    tags: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
    },
    tagChip: {
      backgroundColor: '#f2f4f7',
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    tagText: {
      fontSize: 11,
      color: '#475467',
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    price: {
      fontSize: 15,
      fontWeight: '700',
      color: '#16a34a',
    },
    actions: {
      flex:1,
      flexDirection: 'row',
      justifyContent: 'flex-end',
      gap: 10,
    },
    circleButton: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: '#f8f9fa',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });