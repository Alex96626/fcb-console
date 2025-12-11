import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useEffect, useMemo, type FC } from 'react';

import { DataGrid, type GridColDef, type GridRowParams } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';

import { loadHandbookData  } from '../../api/handbook';
import { openUpsertModal } from '../../store/upsertModal/slice';
import { store, type State } from '../../store/store';
import { Loader } from '../Loader/Loader';

type ConsoleTableProps = {
    selectedHandbookId: number;
};

const ConsoleTable:FC<ConsoleTableProps> = ({ selectedHandbookId }) => {
    const dispatch = useDispatch();
    console.log("render table", {selectedHandbookId});
    useEffect(() => {
        loadHandbookData (30, dispatch, store.getState);
    }, []);

    const handbookData = useSelector(
        (state: State) => state.handbook.dataById[selectedHandbookId]
    );

    const rows = useMemo(() => {
        return handbookData?.items?.map((item) => {
            const id = item.ID;
            const name = item.UF_SERVICE_NAME ?? item.UF_CITY ?? '';
            const price = item.UF_PRICE ?? item.UF_PERCENT ?? '';

            return { id, name, price };
        })
    }, [handbookData]);

     const columns: GridColDef[] = [
        { field: 'id', headerName: 'ID', width: 70 },
        { field: 'name', headerName: 'Услуга', width: 120 },
        { field: 'price', headerName: 'Цена', width: 600 },
    ];

    const paginationModel = { page: 0, pageSize: 50 };

    const handbookId = useSelector((state: State) =>  {
        return state.handbook.handBookId;
    });

    const handlerRowSelect = useCallback((params: GridRowParams) => {
        dispatch(
            openUpsertModal({
                type: 'edit',
                data: {
                    serviceName: params.row.name,
                    price: params.row.price,
                    handbookElementId: params.row.id
                },
                id: handbookId
            })
        );
    }, [dispatch, handbookId]);

    if (!handbookData) {
        return <Loader />
    }

    return (
        <Paper sx={{ height: '100%', width: '100%' }}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{ pagination: { paginationModel } }}
                pageSizeOptions={[5, 10]}
                sx={{ border: 0 }}
                onRowClick={handlerRowSelect}
            />
        </Paper>
    );
};

export { ConsoleTable };
