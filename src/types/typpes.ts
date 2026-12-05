export type ClaimVerification = {
  claim: string;
  verdict: "SUPPORTED" | "UNSUPPORTED" | "CONTRADICTED";
  reason: string;
};
