import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Map "mo:core/Map";

actor {
  type Voter = {
    epicNumber : Text;
    name : Text;
    fatherName : Text;
    photoUrl : Text;
    hasVoted : Bool;
  };

  type Candidate = {
    id : Nat;
    name : Text;
    partyName : Text;
    partySymbol : Text;
    voteCount : Nat;
  };

  type CandidateBasicInfo = {
    id : Nat;
    name : Text;
    partyName : Text;
    partySymbol : Text;
  };

  module Candidate {
    public func compare(c1 : Candidate, c2 : Candidate) : { #less; #equal; #greater } {
      Nat.compare(c1.id, c2.id);
    };
  };

  module Voter {
    public func compare(v1 : Voter, v2 : Voter) : { #less; #equal; #greater } {
      Text.compare(v1.epicNumber, v2.epicNumber);
    };
  };

  let voters = Map.fromIter<Text, Voter>([
    ("XCX10001", { epicNumber = "XCX10001"; name = "Arul"; fatherName = "Kumar"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.16.11_pm_1-019d25b2-11dc-720a-a040-01980b4baea7-1.jpeg"; hasVoted = false }),
    ("XCX10002", { epicNumber = "XCX10002"; name = "Raj"; fatherName = "Ravi"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.19.29_pm-019d25b2-135d-7228-96fe-2f5413df1ae5-2.jpeg"; hasVoted = false }),
    ("XCX10003", { epicNumber = "XCX10003"; name = "Thennarasu"; fatherName = "Murugan"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.19.30_pm_2-019d25b2-1309-77e9-8f9c-b9c6a28a6a91-3.jpeg"; hasVoted = false }),
    ("XCX10004", { epicNumber = "XCX10004"; name = "Karthik"; fatherName = "Selvam"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.16.11_pm_2-019d25b2-1359-77ce-a17d-fe272d57f7f3-4.jpeg"; hasVoted = false }),
    ("XCX10005", { epicNumber = "XCX10005"; name = "Dinesh"; fatherName = "Ganesan"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.16.11_pm-019d25b2-13ca-70aa-998a-ba57f9bc1816-5.jpeg"; hasVoted = false }),
    ("XCX10006", { epicNumber = "XCX10006"; name = "Suresh"; fatherName = "Perumal"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.19.30_pm-019d25b2-13ff-751a-8537-9667a3c7e90a-6.jpeg"; hasVoted = false }),
    ("XCX10007", { epicNumber = "XCX10007"; name = "Ramesh"; fatherName = "Subramani"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.19.31_pm_1-019d25b2-1452-7652-b1ad-ffd15a1f9d58-7.jpeg"; hasVoted = false }),
    ("XCX10008", { epicNumber = "XCX10008"; name = "Mani"; fatherName = "Muthu"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.19.31_pm-019d25b2-1486-7738-8eeb-9c6cdc3c4cdf-8.jpeg"; hasVoted = false }),
    ("XCX10009", { epicNumber = "XCX10009"; name = "Vignesh"; fatherName = "Chandran"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.20.51_pm-019d25b2-14dd-770f-95e1-e42d6cf8d15c-9.jpeg"; hasVoted = false }),
    ("XCX10010", { epicNumber = "XCX10010"; name = "Prakash"; fatherName = "Balan"; photoUrl = "/assets/uploads/whatsapp_image_2026-03-25_at_9.19.30_pm_1-019d25b2-15a2-7546-aac8-b044ecf5bde2-10.jpeg"; hasVoted = false }),
  ].values());

  let candidates = Map.fromIter<Nat, Candidate>([
    (1, { id = 1; name = "Joseph"; partyName = "DVK"; partySymbol = "🌅"; voteCount = 0 }),
    (2, { id = 2; name = "Stanley"; partyName = "TMK"; partySymbol = "🌟"; voteCount = 0 }),
    (3, { id = 3; name = "Saamy"; partyName = "ATMK"; partySymbol = "🌊"; voteCount = 0 }),
    (4, { id = 4; name = "Raj"; partyName = "TTK"; partySymbol = "🔱"; voteCount = 0 }),
  ].values());

  public shared ({ caller }) func castVote(epicNumber : Text, candidateId : Nat) : async Bool {
    let voter = switch (voters.get(epicNumber)) {
      case (null) { Runtime.trap("Voter not found") };
      case (?v) { v };
    };
    if (voter.hasVoted) { Runtime.trap("Voter has already voted") };
    let updatedCandidate = switch (candidates.get(candidateId)) {
      case (null) { Runtime.trap("Candidate not found") };
      case (?c) { { c with voteCount = c.voteCount + 1 } };
    };
    voters.add(epicNumber, { voter with hasVoted = true });
    candidates.add(candidateId, updatedCandidate);
    true;
  };

  public query ({ caller }) func getAllCandidates() : async [Candidate] {
    candidates.values().toArray().sort();
  };

  public query ({ caller }) func getAllCandidatesBasicInfo() : async [CandidateBasicInfo] {
    candidates.values().map(func(c) { { id = c.id; name = c.name; partyName = c.partyName; partySymbol = c.partySymbol } }).toArray();
  };

  public query ({ caller }) func getVoterByEpicNumber(epicNumber : Text) : async Voter {
    switch (voters.get(epicNumber)) {
      case (null) { Runtime.trap("Voter not found") };
      case (?v) { v };
    };
  };

  public query ({ caller }) func hasVoterVoted(epicNumber : Text) : async Bool {
    switch (voters.get(epicNumber)) {
      case (null) { false };
      case (?v) { v.hasVoted };
    };
  };
};
