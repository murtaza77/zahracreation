import { useQuery, useMutation } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetStats() {
  const { actor, isFetching } = useActor();

  return useQuery<{ visitorsCount: number; customersCount: number }>({
    queryKey: ['stats'],
    queryFn: async () => {
      if (!actor) return { visitorsCount: 0, customersCount: 0 };
      const [visitors, customers] = await Promise.all([
        actor.getVisitorsCount(),
        actor.getCustomersCount(),
      ]);
      return {
        visitorsCount: Number(visitors),
        customersCount: Number(customers),
      };
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecordVisit() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) return;
      await actor.incrementVisitors();
    },
  });
}
