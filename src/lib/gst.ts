export function calculateGST(
  taxableAmt: number,
  gstRate: number,
  sellerState: string,
  customerState: string
) {
  const isSameState =
    sellerState.trim().toLowerCase() === customerState.trim().toLowerCase();
  const rateNum = Number(gstRate) || 0;

  if (isSameState) {
    const halfRate = rateNum / 2;
    const cgstAmt = parseFloat(((taxableAmt * halfRate) / 100).toFixed(2));
    const sgstAmt = cgstAmt;
    return {
      gstType: 'SAME_STATE' as const,
      cgstPct: halfRate,
      sgstPct: halfRate,
      igstPct: 0,
      cgstAmt,
      sgstAmt,
      igstAmt: 0,
    };
  }

  const igstAmt = parseFloat(((taxableAmt * rateNum) / 100).toFixed(2));
  return {
    gstType: 'DIFF_STATE' as const,
    cgstPct: 0,
    sgstPct: 0,
    igstPct: rateNum,
    cgstAmt: 0,
    sgstAmt: 0,
    igstAmt,
  };
}

export function getItemMultiplier(
  qty: number,
  weightKg: number,
  unit: string
): number {
  const u = (unit || 'PCS').toUpperCase();
  if (u === 'KG' && weightKg > 0) {
    return weightKg;
  }
  return qty;
}
