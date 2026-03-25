import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Candidate {
    id: bigint;
    voteCount: bigint;
    name: string;
    partyName: string;
    partySymbol: string;
}
export interface CandidateBasicInfo {
    id: bigint;
    name: string;
    partyName: string;
    partySymbol: string;
}
export interface Voter {
    name: string;
    photoUrl: string;
    epicNumber: string;
    fatherName: string;
    hasVoted: boolean;
}
export interface backendInterface {
    castVote(epicNumber: string, candidateId: bigint): Promise<boolean>;
    getAllCandidates(): Promise<Array<Candidate>>;
    getAllCandidatesBasicInfo(): Promise<Array<CandidateBasicInfo>>;
    getVoterByEpicNumber(epicNumber: string): Promise<Voter>;
    hasVoterVoted(epicNumber: string): Promise<boolean>;
}
