import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type UpsertModalData = {
    serviceName: string;
    price: number;
    handbookElementId?: number;
};

export type UpsertModalState = {
    open: boolean;
    data: UpsertModalData | null;
    type: 'add' | 'edit';
    id: number | null;
};

const initialState: UpsertModalState = {
    open: false,
    data: null,
    type: 'add',
    id: null,
};

const upsertModalSlice = createSlice({
    name: 'upsertModal',
    initialState,
    reducers: {
        openUpsertModal: (
            state,
            action: PayloadAction<{
                data: UpsertModalData;
                type: 'add' | 'edit';
                id: number;
            }>
        ) => {
            state.open = true;
            state.data = action?.payload?.data;
            state.type = action?.payload?.type;
            state.id = action?.payload.id;
        },
        closeUpsertModal: (state) => {
            state.open = false;
            state.data = null;
        },
    },
});

export const { openUpsertModal, closeUpsertModal } = upsertModalSlice.actions;
export { upsertModalSlice };
