export const STATUS_COLORS: Record<string, string> = {
  alive: "bg-emerald-500",
  dead: "bg-red-500",
};
export const DEFAULT_STATUS_COLOR = "bg-zinc-500";

export function getStatusColor(status: string | null | undefined) {
  return STATUS_COLORS[status?.toLowerCase() ?? ""] ?? DEFAULT_STATUS_COLOR;
}
