export type ListParams = { page?: number; name?: string; status?: string };

export function buildQuery({ page, name, status }: ListParams) {
  const params = new URLSearchParams();
  if (name) params.set("name", name);
  if (status) params.set("status", status);
  if (page && page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function buildListUrl(params: ListParams) {
  return `/${buildQuery(params)}`;
}

const STATUSES = ["alive", "dead", "unknown"];

export function parseStatus(value: string | undefined) {
  return value && STATUSES.includes(value) ? value : undefined;
}
