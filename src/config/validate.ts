export const validate = (d: Record<string, unknown>) =>
  String(d.name ?? "").trim().length > 1 && /^\S+@\S+\.\S+$/.test(String(d.email ?? ""));
