import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useResources(filters?: { type?: string; level?: string; search?: string }) {
  const queryKey = [api.resources.list.path, filters];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      // Construct URL with query params
      const url = new URL(api.resources.list.path, window.location.origin);
      if (filters?.type) url.searchParams.append('type', filters.type);
      if (filters?.level) url.searchParams.append('level', filters.level);
      if (filters?.search) url.searchParams.append('search', filters.search);

      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch resources");
      return api.resources.list.responses[200].parse(await res.json());
    },
  });
}

export function useResource(id: number) {
  return useQuery({
    queryKey: [api.resources.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.resources.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      
      if (res.status === 403) throw new Error("Premium access required");
      if (res.status === 404) throw new Error("Resource not found");
      if (!res.ok) throw new Error("Failed to fetch resource");
      
      return api.resources.get.responses[200].parse(await res.json());
    },
    retry: false,
  });
}
