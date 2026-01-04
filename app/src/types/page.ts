export interface Page {
  id: string;
  title: string;
  slug: string;
  status: 'draft' | 'published';
  lastModified: string;
}

export interface PageListParams {
  page: number;
  limit: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  filters?: Record<string, any>;
}

export interface PageListResponse {
  data: Page[];
  total: number;
}