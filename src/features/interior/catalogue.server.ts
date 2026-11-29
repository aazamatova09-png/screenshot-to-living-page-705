import { parseCatalogue, type Product } from './rules';
const SHEET = '1P2UvTtWAKw332xyz8CmcOcRK30IifuaEybFpdaBcsq0';
let cache: { at: number; products: Product[] } | null = null;
export async function loadCatalogue(): Promise<Product[]> {
  if (cache && Date.now() - cache.at < 5 * 60_000) return cache.products;
  const lovable = process.env['LOVABLE_API_KEY'];
  const key = process.env['GOOGLE_SHEETS_API_KEY'];
  if (!lovable || !key) throw new Error('Google Sheets credentials missing');
  const res = await fetch(`https://connector-gateway.lovable.dev/google_sheets/v4/spreadsheets/${SHEET}/values/${encodeURIComponent('товары')}!A1:K2000`, { headers: { Authorization: `Bearer ${lovable}`, 'X-Connection-Api-Key': key } });
  if (!res.ok) throw new Error(`Sheets request failed [${res.status}]: ${await res.text()}`);
  const body = (await res.json()) as { values?: string[][] };
  cache = { at: Date.now(), products: parseCatalogue(body.values ?? []) };
  return cache.products;
}
