export class AppError extends Error {
  code: string;
  status: number;
  meta?: Record<string, unknown>;
  constructor(
    code: string,
    message: string,
    status = 400,
    meta?: Record<string, unknown>
  ) {
    super(message);
    this.code = code;
    this.status = status;
    this.meta = meta;
  }
}

export function mapViemError(e: any, fallbackCode = "TX_FAILED") {
  const msg = (e?.shortMessage || e?.message || "").toLowerCase();
  const details = (e?.details || e?.cause?.message || "").toLowerCase();
  const text = `${msg} ${details}`;

  console.log("Viem Error:", text)

  if (text.includes("insufficient funds for transfer")) {
    return new AppError(
      "INSUFFICIENT_FUNDS",
      "Insufficient native token balance for gas fee.",
      402
    );
  }
  if (
    text.includes("fee cap") ||
    text.includes("underpriced") ||
    text.includes("base fee")
  ) {
    return new AppError(
      "FEE_TOO_LOW",
      "Gas fee is too low. Increase the fee / use node recommendations.",
      400
    );
  }
  if (
    text.includes("minout") ||
    text.includes("insufficient output") ||
    text.includes("slippage")
  ) {
    return new AppError(
      "SLIPPAGE_EXCEEDED",
      "Output < minOut (slippage excedded).",
      400
    );
  }
  if (text.includes("revert")) {
    return new AppError(
      "EXECUTION_REVERTED",
      "Transaction reverts upon contract execution.",
      400
    );
  }
  return new AppError(fallbackCode, "Failed Transaction", 500, {
    raw: e?.message,
  });
}
