// BTC Tomorrow: Sharpest Price Call Wins — entry for the Wednesday 9 December 2026 close.
// Call (fresh, CoinGecko live Dec 8 08:23 CST): BTC $47,273, +1.47% in 24h.
// 3-day hourly range $41,334-$48,563; last 12 hourly closes $46,509-$47,683,
// coiling around the 61.8% retrace of the $51,108-$41,334 flush.
// Target $49,000 = 78.6% retrace of the same flush ($49,016).
// Invalidation: an hourly close below $46,221 (the 50% retrace).
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

const entry = "BTC closes Wednesday 9 December at $49,000, the 78.6% retrace of the $51,108-$41,334 flush. The bounce reclaimed the 61.8% level at $47,375 and coils $46,500-$47,700 around it; holding it opens $49,000. Wrong on an hourly close below $46,221, the 50% retrace.";

// The kit runs the program with a temp output dir via MAKEFUN_OUTPUT_DIR;
// fall back to /output only when the variable is unset.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");

// Round-trip check: read the file back and fail loudly if it is not
// byte-identical to the call, so a bad write never ships silently.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== entry) {
  throw new Error(`entry.txt round-trip mismatch: wrote ${entry.length} chars, read back ${back.length}`);
}
