export type HandbookItem = {
    ID: string;
    UF_PRICE?: string;
    UF_CITY: string;
    UF_SERVICE_NAME?: string;
    UF_PERCENT?: string;
};

export type HandbookData = {
    success: 'true' | 'false';
    items: HandbookItem[];
};

export type HandbookListItem = {
    id: number;
    name: string;
}

export type HandbookListResponse = {
    success: boolean;
    items: HandbookListItem[];
};

export type HandbookState = {
  list: Record<number, HandbookListItem>;
  dataById: Record<number, HandbookData | undefined>;
  handBookId: number
};
