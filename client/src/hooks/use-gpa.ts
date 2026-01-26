import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { insertGpaRecordSchema, type InsertGpaRecord } from "@shared/schema";

export function useGpaRecords() {
  return useQuery({
    queryKey: [api.gpa.list.path],
    queryFn: async () => {
      const res = await fetch(api.gpa.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch GPA records");
      return api.gpa.list.responses[200].parse(await res.json());
    },
  });
}

export function useAddGpaRecord() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertGpaRecord) => {
      const validated = insertGpaRecordSchema.parse(data);
      const res = await fetch(api.gpa.create.path, {
        method: api.gpa.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) throw new Error("Failed to add GPA record");
      return api.gpa.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.gpa.list.path] }),
  });
}

export function useDeleteGpaRecord() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.gpa.delete.path, { id });
      const res = await fetch(url, { 
        method: api.gpa.delete.method,
        credentials: "include" 
      });
      
      if (!res.ok) throw new Error("Failed to delete GPA record");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.gpa.list.path] }),
  });
}
