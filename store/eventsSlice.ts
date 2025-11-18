// store/eventsSlice.ts
import { eventsRequest } from '@/services/api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export interface EventItem {
  id: number;
  title: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  priceLabel?: string;
  city?: string;
  country?: string;
  tags: string[];
  imageUrl?: string;
  organizer?: string;
}

interface EventsState {
  items: EventItem[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
}

const initialState: EventsState = {
  items: [],
  loading: false,
  error: null,
};

export const loadEvents = createAsyncThunk(
  'events/load',
  async ({ token }: { token: string }) => {
    const payload = await eventsRequest(token);
    
    const raw = Array.isArray(payload.data)
      ? payload.data
      : Array.isArray((payload as any).data?.data)
      ? (payload as any).data.data
      : Array.isArray((payload as any).data?.events)
      ? (payload as any).data.events
      : [];

    return raw.map((item: any, index: number): EventItem => ({
      id: Number(item.id ?? index),
      title: item.event_name  ?? 'Untitled Event',
      description: item.short_description ?? item.description ?? '',
      startDate: item.readable_from_date ?? item.startDate,
      endDate: item.readable_to_date ?? item.endDate,
      priceLabel: item.price ?? item.entry_fee ?? '',
      city: item.city ?? item.venue_city ?? '',
      country: item.country ?? item.venue_country ?? '',
      tags: [
        item.event_type,
        ...(Array.isArray(item.categories) ? item.categories : []),
        item.primary_dance,
      ]
        .filter(Boolean)
        .map(String),
      imageUrl: item.event_profile_img ,
      organizer: item.organizer ?? item.host,
    }));
  }
);

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadEvents.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(loadEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Unable to load events';
      });
  },
});

export default eventsSlice.reducer;