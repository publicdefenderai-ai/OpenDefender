import { ChargeConfirmationError, selectionNotice } from '@shared/guidance-availability';
import { ArizonaChargeConfirmationError, arizonaReselectionNotice } from "@shared/arizona-assault";
import { OhioChargeConfirmationError, ohioReselectionNotice } from "@shared/ohio-guidance-output";
import { NewYorkPlaceholderConfirmationError, newYorkPlaceholderNotice } from "@shared/new-york-placeholder-hold";
import { TexasBaselineConfirmationError, texasBaselineNotice } from "@shared/texas-baseline-hold";

export function guidanceExportNotice(error: unknown, language: string): string | undefined {
  if (error instanceof ArizonaChargeConfirmationError) return arizonaReselectionNotice(language);
  if (error instanceof NewYorkPlaceholderConfirmationError) return newYorkPlaceholderNotice(language);
  if (error instanceof ChargeConfirmationError) return selectionNotice(language);
  if (error instanceof OhioChargeConfirmationError) return ohioReselectionNotice(language);
  if (error instanceof TexasBaselineConfirmationError) return texasBaselineNotice(language);
  return undefined;
}
