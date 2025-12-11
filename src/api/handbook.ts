import type { HandbookData, HandbookListResponse } from "../store/handbook/types";
import { apiFetch } from "./client";
import { setHandbookData} from "../store/handbook/slice";
import type { AppDispatch, State } from "../store/store";
import type { UpsertModalData } from "../store/upsertModal/slice";

const BASE = 'https://dev-study.fcb.expert/local/app/UnitEconomic/api/index.php';

export const loadHandbookList = async () => {
  const option = {
    method: 'GET',
    params: { action: 'handbookList' },
  };

  const response = (await apiFetch(BASE, option)) as HandbookListResponse | null;
  if (!response?.items) return;

  return response.items;
};

export const loadHandbookData = async (id: number, dispatch: AppDispatch, getState: () => State) => {
  const cachedData = getState().handbook.dataById[id];
  if (cachedData) {
    console.log(`Handbook ${id} уже есть в кеше`);
    return cachedData;
  }
  
  const option = {
    method: 'GET',
    params: { action: 'list', id },
  };

  const response = (await apiFetch(BASE, option)) as HandbookData | null;
  if (!response) return;
  dispatch(setHandbookData({ id, data: response }));
};

export const updateHandbookItem = async (id: number | null, data: UpsertModalData | null) => {
  
  const option = {
    method: 'POST',
    params: JSON.stringify({ action: 'update', 'id': id, data }),
  };

  const response = await fetch('https://dev-study.fcb.expert/local/app/UnitEconomic/api/index.php', {
    method: 'POST',
    body: option.params
  });

  const result = await response.json();
  console.log(result);
  
  return response;
}

export const addHandbookItem = async(id: number | null, data: UpsertModalData | null) => {
  const option = {
    method: 'POST',
    params: JSON.stringify({ action: 'add', 'id': id, data }),
  };

  const response = await fetch('https://dev-study.fcb.expert/local/app/UnitEconomic/api/index.php', {
    method: 'POST',
    body: option.params
  });

  const result = await response.json();
  console.log(result);
  
  return response;
}
