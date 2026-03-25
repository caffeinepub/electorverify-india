import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Candidate, CandidateBasicInfo, Voter } from "../backend.d";
import { useActor } from "./useActor";

export function useGetVoterByEpic(epicNumber: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Voter | null>({
    queryKey: ["voter", epicNumber],
    queryFn: async () => {
      if (!actor || !epicNumber) return null;
      try {
        return await actor.getVoterByEpicNumber(epicNumber);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!epicNumber,
  });
}

export function useGetAllCandidatesBasicInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<CandidateBasicInfo[]>({
    queryKey: ["candidates-basic"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCandidatesBasicInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllCandidates() {
  const { actor, isFetching } = useActor();
  return useQuery<Candidate[]>({
    queryKey: ["candidates"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCandidates();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCastVote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation<
    boolean,
    Error,
    { epicNumber: string; candidateId: bigint }
  >({
    mutationFn: async ({ epicNumber, candidateId }) => {
      if (!actor) throw new Error("Not connected");
      return actor.castVote(epicNumber, candidateId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["candidates"] });
      queryClient.invalidateQueries({ queryKey: ["candidates-basic"] });
    },
  });
}
