import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

export function useTests() {
  return useQuery({
    queryKey: [api.tests.list.path],
    queryFn: async () => {
      const res = await fetch(api.tests.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch tests");
      return api.tests.list.responses[200].parse(await res.json());
    },
  });
}

export function useTest(id: number) {
  return useQuery({
    queryKey: [api.tests.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.tests.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      
      if (res.status === 403) throw new Error("Premium access required");
      if (res.status === 404) throw new Error("Test not found");
      if (!res.ok) throw new Error("Failed to fetch test");
      
      return api.tests.get.responses[200].parse(await res.json());
    },
    retry: false,
  });
}

export function useSubmitTest(id: number) {
  return useMutation({
    mutationFn: async (answers: Record<number, number>) => {
      const url = buildUrl(api.tests.submit.path, { id });
      const res = await fetch(url, {
        method: api.tests.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
        credentials: "include",
      });
      
      if (!res.ok) throw new Error("Failed to submit test");
      return api.tests.submit.responses[200].parse(await res.json());
    },
  });
}
