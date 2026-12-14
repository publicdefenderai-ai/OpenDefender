// Full state name -> postal code, matching the normalization already used in
// server/services/legal-accuracy-validator.ts and shared/jurisdiction-procedure-rules.ts.
// Duplicated locally (not imported) because this file is shared with client bundles and
// the validator lives server-side only.
const STATE_NAME_TO_CODE: Record<string, string> = {
  'CALIFORNIA': 'CA', 'TEXAS': 'TX', 'FLORIDA': 'FL', 'NEW YORK': 'NY',
  'PENNSYLVANIA': 'PA', 'ILLINOIS': 'IL', 'OHIO': 'OH', 'GEORGIA': 'GA',
  'NORTH CAROLINA': 'NC', 'MICHIGAN': 'MI', 'NEW JERSEY': 'NJ',
  'VIRGINIA': 'VA', 'WASHINGTON': 'WA', 'ARIZONA': 'AZ', 'MASSACHUSETTS': 'MA',
  'TENNESSEE': 'TN', 'INDIANA': 'IN', 'MISSOURI': 'MO', 'MARYLAND': 'MD',
  'WISCONSIN': 'WI', 'COLORADO': 'CO', 'MINNESOTA': 'MN', 'SOUTH CAROLINA': 'SC',
  'ALABAMA': 'AL', 'LOUISIANA': 'LA', 'KENTUCKY': 'KY', 'OREGON': 'OR',
  'OKLAHOMA': 'OK', 'CONNECTICUT': 'CT', 'UTAH': 'UT', 'IOWA': 'IA',
  'NEVADA': 'NV', 'ARKANSAS': 'AR', 'MISSISSIPPI': 'MS', 'KANSAS': 'KS',
  'NEW MEXICO': 'NM', 'NEBRASKA': 'NE', 'WEST VIRGINIA': 'WV', 'IDAHO': 'ID',
  'HAWAII': 'HI', 'NEW HAMPSHIRE': 'NH', 'MAINE': 'ME', 'MONTANA': 'MT',
  'RHODE ISLAND': 'RI', 'DELAWARE': 'DE', 'SOUTH DAKOTA': 'SD', 'NORTH DAKOTA': 'ND',
  'ALASKA': 'AK', 'VERMONT': 'VT', 'WYOMING': 'WY', 'DISTRICT OF COLUMBIA': 'DC',
  'PUERTO RICO': 'PR', 'GUAM': 'GU', 'U.S. VIRGIN ISLANDS': 'VI',
  'VIRGIN ISLANDS': 'VI', 'AMERICAN SAMOA': 'AS',
  'NORTHERN MARIANA ISLANDS': 'MP', 'CNMI': 'MP',
  'FEDERAL': 'federal',
};

export function normalizeJurisdictionCode(jurisdiction: string): string {
  const normalized = jurisdiction.toUpperCase().trim();
  const mapped = Object.hasOwn(STATE_NAME_TO_CODE, normalized) ? STATE_NAME_TO_CODE[normalized] : normalized;
  return mapped.toLowerCase();
}
