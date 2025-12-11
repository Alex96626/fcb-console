import { useState, type ChangeEvent, type FC, useEffect } from 'react';

import { Box, Modal, TextField, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';

import { selectUpsertModal } from '../../store/upsertModal/select';
import { closeUpsertModal } from '../../store/upsertModal/slice';
import { addHandbookItem, updateHandbookItem } from '../../api/handbook';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

const UpsertModal: FC<unknown> = () => {
    const dispatch = useDispatch();
    const { open, data, type, id } = useSelector(selectUpsertModal);
    const [serviceName, setServiceName] = useState('');
    const [price, setPrice] = useState(0);
    const [handbookElementId, setHandbookElementId] = useState(0);

    useEffect(() => {
        if (data) {
            setServiceName(data.serviceName ?? '');
            setPrice(Number(data.price) ?? 0);
            setHandbookElementId(Number(data.handbookElementId));
        }
    }, [data]);

    const handleClose = () => dispatch(closeUpsertModal());

    const handlerSetServiceName = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setServiceName(value);
    };

    const handlerSetPrice = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setPrice(Number(value));
    };

    const handlerUpdateHandBookItem = async () => {
        
        switch (type) {
            case 'add':
                
                await addHandbookItem(id, {
                    serviceName,
                    price,
                });

                break;

            case 'edit':
                await updateHandbookItem(id, {
                    serviceName,
                    price,
                    handbookElementId,
                });

                break;

            default:
                break;
        }

        handleClose();
    };

    return (
        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby='modal-modal-title'
            aria-describedby='modal-modal-description'
        >
            <Box sx={style} component='form'>
                {serviceName !== '' && (
                    <TextField
                        label='Услуга'
                        value={serviceName}
                        onChange={handlerSetServiceName}
                        fullWidth
                        sx={{ mb: 2 }}
                    />
                )}

                {serviceName === '' && (
                    <TextField
                        label='Услуга'
                        value={serviceName}
                        onChange={handlerSetServiceName}
                        fullWidth
                        sx={{ mb: 2 }}
                        error
                        id='outlined-error-helper-text'
                        helperText='Название не задано'
                    />
                )}

                {price > 0 && (
                    <TextField
                        label='Цена'
                        type='number'
                        value={price}
                        onChange={handlerSetPrice}
                        fullWidth
                        sx={{ mb: 2 }}
                    />
                )}
                {price <= 0 && (
                    <TextField
                        label='Цена'
                        type='number'
                        value={price}
                        onChange={handlerSetPrice}
                        error
                        id='outlined-error-helper-text'
                        helperText='Цена меньше или равно 0'
                        fullWidth
                        sx={{ mb: 2 }}
                    />
                )}
                <Button variant='contained' onClick={handlerUpdateHandBookItem} disabled={price <= 0 || serviceName === ''}>
                    Сохранить
                </Button>
            </Box>
        </Modal>
    );
};

export { UpsertModal };
