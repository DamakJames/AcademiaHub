import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useUpgradeSubscription() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (plan: 'basic' | 'premium') => {
      const res = await fetch(api.subscription.upgrade.path, {
        method: api.subscription.upgrade.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
        credentials: "include",
      });
      
      if (!res.ok) throw new Error("Failed to upgrade subscription");
      return api.subscription.upgrade.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate the auth user query to update UI permissions immediately
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
  });
}
