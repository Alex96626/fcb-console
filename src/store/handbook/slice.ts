import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { HandbookData, HandbookState } from './types';

const initialState: HandbookState = {
    list: {},
    dataById: {},
    handBookId: 30,
};

const handbookSlice = createSlice({
    name: 'handbook',
    initialState,
    reducers: {
        setHandbookData: (
            state,
            action: PayloadAction<{ id: number; data: HandbookData }>
        ) => {
            state.dataById[action.payload.id] = action.payload.data;
        },
        setHandbookId: (state, action: PayloadAction<{ id: number }>) => {
            state.handBookId = action.payload.id;
        },
    },
});

export const { setHandbookData } = handbookSlice.actions;
export { handbookSlice };
