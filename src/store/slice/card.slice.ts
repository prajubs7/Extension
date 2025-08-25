
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  cards: [
    {
      id: 1,
      title: 'Card Title 1',
      description: 'This is the first card description.',
      status: true, // true = active, false = inactive
    },
    {
      id: 2,
      title: 'Card Title 2',
      description: 'This is the second card description.',
      status: true,
    },
    {
      id: 3,
      title: 'Card Title 3',
      description: 'This is the third card description.',
      status: true,
    },
  ],
  filter: 'all',
};

const cardSlice = createSlice({
  name: 'card',
  initialState,
  reducers: {
    toggleStatus: (state, action: PayloadAction<{ id: string }>) => {
      const card = state.cards.find(c => c.id === Number(action.payload.id));
      console.log('Toggling status for card:', card); // debug log
      if (card) {
        card.status = !card.status;
      }
    },
    setFilter: (state, action) => {
      console.log('Setting filter to:', action.payload); // debug log
      state.filter = action.payload;
    },
    removeCard: (state, action) => {
      const card = state.cards.find(c => c.id === action.payload);
      console.log('Found card to remove:', card);
      if (card) {
        card.status = false;
      }
    },
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const card = state.cards.find(c => c.id === id);
      if (card) {
        card.status = status;
      }
    },
  },
});

export const { toggleStatus, setFilter, removeCard, updateStatus } =
  cardSlice.actions;
export const cardReducer = cardSlice.reducer;
