export type PageId = "home" | "architecture" | "functional" | "contracts" | "features" | "roadmap";
export type Tone = "cyan" | "lime" | "violet" | "amber" | "rose";

export interface KpiItem {
  label: string;
  value: string;
  sub: string;
  tone: Tone;
}

export interface InvariantItem {
  badge: string;
  tone: Tone;
  title: string;
  desc: string;
}

export interface AdrItem {
  id: string;
  title: string;
  status: string;
  ticket: string;
  authors: string;
  context: string;
  decisions: string[];
  mitigations: string;
}

export interface ArchNodeInfo {
  id: "mobile" | "signaling" | "receiver" | "sdk" | "runner";
  title: string;
  badge: string;
  summary: string;
  points: string[];
}

export interface RepoInfo {
  name: string;
  lane: string;
  branch: string;
  stack: string;
  tests: string;
  commits: string[];
  tree: string;
  commands: string;
}

export interface ContractOp {
  id: string;
  boundary: "A" | "B" | "C" | "D";
  method: "POST" | "GET" | "WS" | "PORT" | "SDK";
  path: string;
  summary: string;
  timeout: string;
  idempotency: string;
  errors: string;
  request: string;
  response: string;
}

export interface FeatureDoc {
  id: string;
  title: string;
  status: string;
  tone: Tone;
  size: "S" | "M" | "L" | "H";
  branch: string;
  updatedAt: string;
  repos: string[];
  summary: string;
  gates: {
    id: string;
    name: string;
    status: "approved" | "pending";
    approver: string;
    date: string;
    artifact: string;
    sha: string;
  }[];
  tasks: {
    id: string;
    spec: string;
    repo: string;
    status: "done" | "pending";
    commit: string;
    title: string;
    evidence: string;
  }[];
  acceptanceCriteria: {
    id: string;
    title: string;
    status: "implemented" | "pending-physical" | "pending";
    desc: string;
  }[];
  log: {
    date: string;
    id: string;
    title: string;
    desc: string;
  }[];
}
