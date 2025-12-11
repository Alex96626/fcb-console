import { useCallback, useEffect, useState, type FC } from 'react';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';

import { loadHandbookList, loadHandbookData } from '../../api/handbook';
import { openUpsertModal } from '../../store/upsertModal/slice';
import { store } from '../../store/store';

type Handbook = {
    id: number;
    name: string;
};

type HandbookList = Handbook[];

type TabPanelProps = {
    onSelectedHandbookId: (id: number) => void;
}

const TabPanel: FC<TabPanelProps> = ({ onSelectedHandbookId }) => {
    const [handbookList, setHandbookList] = useState<HandbookList | undefined>(undefined);
    const [activeId, setActiveId] = useState<number | undefined>(undefined);
    const dispatch = useDispatch();
       
    useEffect(() => {
        (async () => {
            const handbookListResponse = await loadHandbookList();
            setHandbookList(handbookListResponse);
        })();
    }, []);

    const handlerOpenUpsertModal = () => {
        dispatch(
            openUpsertModal({
                type: 'add',
                data: { serviceName: '', price: 0, handbookElementId: undefined },
                id: activeId ?? 30
            })
        );
    };

    const handlerSelectedHandbookId = useCallback(
        (id: number) => {
            setActiveId(id);
            return onSelectedHandbookId(id);
        },
        [onSelectedHandbookId]
    );

    return (
        <div>
            <ButtonGroup variant='contained' aria-label='Basic button group'>
                {handbookList?.map(({ id, name }) => (
                    <Button
                        onClick={() => {
                            loadHandbookData(id, dispatch, store.getState);
                            handlerSelectedHandbookId(id);
                        }}
                        key={id}
                    >
                        {name}
                    </Button>
                ))}
            </ButtonGroup>
            <Button onClick={handlerOpenUpsertModal}>Добавить</Button>
        </div>
    );
};

export { TabPanel };
