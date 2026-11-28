
export type FindingStatus =
  | "Under investigation"
  | "Confirmed"
  | "Fix proposed"
  | "Resolved";

export type FindingSeverity =
  | "Critical"
  | "High"
  | "Medium"
  | "Low";

export interface AffectedFile {
  path: string;
  startLine: number;
  endLine: number;
  snippet: string;
}

export interface TestEvidence {
  testName: string;
  expected: string;
  actual: string;
  result: "Failing" | "Passing";
}

export interface FindingEvidence {
  reproductionSteps: string[];
  affectedFiles: AffectedFile[];
  testEvidence: TestEvidence[];
}

export interface RootCauseAnalysis {
  summary: string;
  executionFlow: string[];
  contributingFactors: string[];
  confidence: "Low" | "Medium" | "High";
}


export type FixReviewStatus = "Awaiting review" | "Approved" | "Rejected";

export interface CodeDiffLine {
  type: "unchanged" | "added" | "removed";
  content: string;
  oldLineNumber?: number;
  newLineNumber?: number;
}

export interface ProposedFixFile {
  path: string;
  additions: number;
  deletions: number;
  diff: CodeDiffLine[];
}

export interface ProposedFix {
  explanation: string;
  reviewStatus: FixReviewStatus;
  filesChanged: ProposedFixFile[];
}


export interface ValidationTest {
  testName: string;
  result: "Passed" | "Failed" | "Skipped";
  duration: string;
}

export interface ValidationReport {
  status: "Passed" | "Failed" | "Pending";
  summary: string;
  tests: ValidationTest[];
  beforeFix: string;
  afterFix: string;
}


export interface Finding {
  id: string;
  title: string;
  repository: string;
  description: string;
  severity: FindingSeverity;
  status: FindingStatus;
  detectedAt: string;
  category: string;
  evidence?: FindingEvidence;
  rootCauseAnalysis?: RootCauseAnalysis;
  proposedFix?: ProposedFix;
  validationReport?: ValidationReport;
}

export const findings: Finding[] = [
  {
    id: "BUG-001",
    title: "Wallet balance inconsistency",
    repository: "payment-service",
    description:
      "A wallet balance read immediately after a transaction may return stale data from a replica.",
    severity: "Critical",
    status: "Confirmed",
    detectedAt: "12 min ago",
    category: "Data consistency",
    evidence: {
      reproductionSteps: [
        "Start with a wallet balance of ₹500.",
        "Submit a transaction that adds ₹100.",
        "Immediately request the wallet balance.",
        "Observe that the response may still show ₹500 instead of ₹600.",
      ],
      affectedFiles: [
        {
          path: "src/services/wallet.ts",
          startLine: 42,
          endLine: 48,
          snippet:
            "// Illustrative mock code\nconst balance = await walletReplica.getBalance(userId);\nreturn balance;",
        },
      ],
      testEvidence: [
        {
          testName: "should return updated balance immediately after deposit",
          expected: "₹600",
          actual: "₹500",
          result: "Failing",
        },
      ],
    },
    rootCauseAnalysis: {
      summary:
        "The wallet balance read is routed to a replica that has not yet applied the latest transaction. The application returns this stale balance without ensuring the read reflects the preceding write.",

      executionFlow: [
        "User submits a ₹100 wallet deposit.",
        "The transaction is successfully committed on the primary database.",
        "The application immediately requests the updated wallet balance.",
        "The read request is routed to a replica.",
        "Replication lag causes the replica to return the previous balance of ₹500.",
      ],

      contributingFactors: [
        "Reads are distributed across database replicas.",
        "Replica replication is asynchronous.",
        "The balance read does not guarantee read-after-write consistency.",
      ],

      confidence: "High",
    },

    proposedFix: {
      explanation:
        "Ensure read-after-write consistency by fetching the wallet balance from the primary database immediately after a successful transaction. This prevents a replica with replication lag from returning a stale balance.",

      reviewStatus: "Awaiting review",

      filesChanged: [
        {
          path: "src/services/wallet.ts",
          additions: 3,
          deletions: 1,

          diff: [
            {
              type: "unchanged",
              content: "async function getWalletBalance(userId: string) {",
              oldLineNumber: 42,
              newLineNumber: 42,
            },
            {
              type: "removed",
              content: "  const balance = await walletReplica.getBalance(userId);",
              oldLineNumber: 43,
            },
            {
              type: "added",
              content: "  // Read from primary to guarantee read-after-write consistency",
              newLineNumber: 43,
            },
            {
              type: "added",
              content: "  const balance = await walletPrimary.getBalance(userId);",
              newLineNumber: 44,
            },
            {
              type: "unchanged",
              content: "  return balance;",
              oldLineNumber: 44,
              newLineNumber: 45,
            },
            {
              type: "unchanged",
              content: "}",
              oldLineNumber: 45,
              newLineNumber: 46,
            },
          ],
        },
      ],
    },

    validationReport: {
      status: "Passed",

      summary:
        "The proposed change was tested against the wallet balance consistency scenario. The updated balance is now returned correctly after the deposit.",

      tests: [
        {
          testName: "should return updated balance immediately after deposit",
          result: "Passed",
          duration: "124 ms",
        },
        {
          testName: "should return existing balance without transactions",
          result: "Passed",
          duration: "86 ms",
        },
        {
          testName: "should handle concurrent wallet deposits",
          result: "Passed",
          duration: "213 ms",
        },
      ],

      beforeFix: "₹500 returned after depositing ₹100",
      afterFix: "₹600 returned after depositing ₹100",
    },

  },
  {
    id: "BUG-002",
    title: "Empty username not handled",
    repository: "user-service",
    description:
      "Submitting an empty username causes an unexpected application error.",
    severity: "High",
    status: "Under investigation",
    detectedAt: "35 min ago",
    category: "Input handling",
  },
  {
    id: "BUG-003",
    title: "Month-end billing calculation",
    repository: "billing-service",
    description:
      "Invoices generated on the last day of the month use an incorrect billing period.",
    severity: "Medium",
    status: "Fix proposed",
    detectedAt: "2 hours ago",
    category: "Date calculation",
  },
  {
    id: "BUG-004",
    title: "Notification retry duplication",
    repository: "notification-service",
    description:
      "Retrying a failed notification can result in duplicate delivery.",
    severity: "Medium",
    status: "Resolved",
    detectedAt: "Yesterday",
    category: "Retry handling",
  },
];
