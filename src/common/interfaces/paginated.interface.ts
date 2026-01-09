export interface PaginatedResult<T> {
  data: T[];
  total: number;   // total de registros en BD
  page: number;    // página actual
  limit: number;   // registros por página
  lastPage: number; // total de páginas
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  search?: string; // opcional, para filtros
}
