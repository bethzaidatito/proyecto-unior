export interface PaginationQuery {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export async function paginate<T>(
  repo: any,
  query: PaginationQuery,
  where: any = {},
  relations: string[] = [],
): Promise<PaginationResult<T>> {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;

  const [data, total] = await repo.findAndCount({
    where,
    take: limit,
    skip: (page - 1) * limit,
    relations,
    order: { id: 'DESC' },
  });

  return {
    data,
    total,
    page,
    limit,
  };
}
