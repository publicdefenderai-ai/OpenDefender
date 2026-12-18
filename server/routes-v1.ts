import { canOfferCharge } from "@shared/guidance-fact-policy";
import type { Express, Request, Response } from "express";
import { Router as ExpressRouter } from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { addChargesToSearchIndex, search, getSearchIndexStats } from "./services/search-indexer";
import {
  publicCharge,
  getSelectableCharges,
  getChargesByJurisdiction,
  getChargeById,
  getInstructionRef,
  getInstructionUrl,
  getVerifiedCitation,
} from "../shared/criminal-charges";
import { devLog } from "./utils/dev-logger";
import {
  AUTHORITY_BACKED_JURISDICTIONS,
  getCurrentAuthoritySelectableChargeIds,
} from "./services/authority-eligibility";
import { openApiSpec } from "./openapi";
import { jsonSchemas, getSchemaList } from "./schemas/api-schemas";
import { diversionPrograms } from "../shared/diversion-programs-data";
import { legalGlossaryTerms } from "../shared/legal-glossary-data";
import { expungementRules } from "../shared/expungement-data";
import type { DiversionProgram, ExpungementRule, GlossaryTerm } from "@shared/schema";
import { getSearchResultLimitPolicy } from "./config/search-result-limits";

const PUBLIC_API_CORS_OPTIONS = {
  origin: true,
  methods: ['GET', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept'],
  maxAge: 86400,
};

const publicApiRateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
  message: {
    success: false,
    error: 'Rate limit exceeded. Please try again shortly.',
    retryAfter: 60
  },
  standardHeaders: true,
  legacyHeaders: false,
  validate: { trustProxy: false, xForwardedForHeader: false }
});

function toCSV(data: any[], columns: string[]): string {
  const header = columns.join(',');
  const rows = data.map(item => 
    columns.map(col => {
      const val = item[col];
      if (val === null || val === undefined) return '';
      const str = String(val);
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    }).join(',')
  );
  return [header, ...rows].join('\n');
}

export function registerV1Routes(app: Express): void {
  const router = ExpressRouter();
  
  router.use(cors(PUBLIC_API_CORS_OPTIONS));
  router.use(publicApiRateLimiter);
  
  router.get('/openapi.json', (req: Request, res: Response) => {
    res.json(openApiSpec);
  });

  router.get('/search', async (req: Request, res: Response) => {
    try {
      const q = req.query.q as string;
      const lang = (req.query.lang as string) || 'en';
      const types = req.query.types as string;
      const jurisdiction = req.query.jurisdiction as string | undefined;
      const { default: defaultLimit, max: maxLimit } = getSearchResultLimitPolicy(types);
      const limit = Math.max(1, Math.min(parseInt(req.query.limit as string) || defaultLimit, maxLimit));
      const offset = req.query.offset === undefined ? 0 : Number(req.query.offset);
      if (!Number.isSafeInteger(offset) || offset < 0) {
        return res.status(400).json({ success: false, error: 'offset must be a non-negative integer' });
      }

      if (!q || q.length < 2 || q.length > 100) {
        return res.status(400).json({
          success: false,
          error: 'Query parameter "q" must be 2-100 characters'
        });
      }

      const currentAuthoritySelectableIds = await getCurrentAuthoritySelectableChargeIds();
      addChargesToSearchIndex(
        getChargesByJurisdiction("PA").filter((charge) =>
          currentAuthoritySelectableIds.has(charge.id),
        ),
      );
      const searchResult = search({
        query: q,
        language: lang === 'es' ? 'es' : 'en',
        filters: {
          ...(types ? { types: types.split(',') as any[] } : {}),
          ...(jurisdiction ? { jurisdiction } : {}),
          // Apply the authority boundary during scoring so totals cannot
          // expose withheld authority-backed charges.
          chargeIds: [...currentAuthoritySelectableIds].map((id) => `charge-${id}`),
        },
        limit,
        offset,
      });

      res.json({
        success: true,
        results: searchResult.results.slice(0, limit),
        meta: {
          totalResults: searchResult.totalCount,
          queryTime: searchResult.searchTimeMs,
          suggestions: searchResult.suggestions
        }
      });
    } catch (error) {
      devLog('api-v1', `Search error: ${error}`);
      res.status(500).json({ success: false, error: 'Search failed' });
    }
  });

  router.get('/charges', async (req: Request, res: Response) => {
    try {
      const jurisdiction = req.query.jurisdiction as string;
      const category = req.query.category as string;
      const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const currentAuthoritySelectableIds = await getCurrentAuthoritySelectableChargeIds();
      let filtered = getSelectableCharges().filter((charge) =>
        canOfferCharge(charge) && currentAuthoritySelectableIds.has(charge.id),
      ).map(publicCharge);

      if (jurisdiction) {
        filtered = filtered.filter(c => 
          c.jurisdiction.toLowerCase() === jurisdiction.toLowerCase()
        );
      }

      if (category) {
        filtered = filtered.filter(c => c.category === category);
      }

      const total = filtered.length;
      const data = filtered.slice(offset, offset + limit).map(charge => {
        const instructionRef = getInstructionRef(charge);
        const instructionUrl = getInstructionUrl(charge);
        return {
          ...charge,
          citation: getVerifiedCitation(charge) ?? null,
          ...(instructionRef ? { instructionRef } : {}),
          ...(instructionUrl ? { instructionUrl } : {}),
        };
      });

      res.json({
        success: true,
        data,
        meta: { total, limit, offset }
      });
    } catch (error) {
      devLog('api-v1', `Charges error: ${error}`);
      res.status(500).json({ success: false, error: 'Failed to retrieve charges' });
    }
  });

  router.get('/charges/:id', async (req: Request, res: Response) => {
    try {
      const record = getChargeById(req.params.id);
      const charge = record && canOfferCharge(record) ? publicCharge(record) : undefined;
      if (!charge) {
        return res.status(404).json({ success: false, error: 'Charge not found' });
      }
      if (AUTHORITY_BACKED_JURISDICTIONS.has(charge.jurisdiction)) {
        const currentAuthoritySelectableIds = await getCurrentAuthoritySelectableChargeIds();
        if (!currentAuthoritySelectableIds.has(charge.id)) {
          return res.status(404).json({ success: false, error: 'Charge not found' });
        }
      }
      const instructionRef = getInstructionRef(charge);
      const instructionUrl = getInstructionUrl(charge);
      res.json({
        success: true,
        data: {
          ...charge,
          citation: getVerifiedCitation(charge) ?? null,
          ...(instructionRef ? { instructionRef } : {}),
          ...(instructionUrl ? { instructionUrl } : {}),
        }
      });
    } catch (error) {
      devLog('api-v1', `Charge lookup error: ${error}`);
      res.status(500).json({ success: false, error: 'Failed to retrieve charge' });
    }
  });

  router.get('/diversion-programs', (req: Request, res: Response) => {
    try {
      const state = req.query.state as string;
      const county = req.query.county as string;
      const type = req.query.type as string;

      let filtered = diversionPrograms;

      if (state) {
        filtered = filtered.filter((p: DiversionProgram) => 
          p.state?.toLowerCase() === state.toLowerCase()
        );
      }

      if (county) {
        filtered = filtered.filter((p: DiversionProgram) => 
          p.county?.toLowerCase().includes(county.toLowerCase())
        );
      }

      if (type) {
        filtered = filtered.filter((p: DiversionProgram) => 
          p.programTypes?.some(pt => pt.toLowerCase().includes(type.toLowerCase()))
        );
      }

      res.json({ success: true, data: filtered });
    } catch (error) {
      devLog('api-v1', `Diversion programs error: ${error}`);
      res.status(500).json({ success: false, error: 'Failed to retrieve programs' });
    }
  });

  router.get('/glossary', (req: Request, res: Response) => {
    try {
      const lang = (req.query.lang as string) || 'en';
      
      const terms = legalGlossaryTerms.map((term: any) => ({
        id: term.id,
        term: lang === 'es' && term.termEs ? term.termEs : term.term,
        definition: lang === 'es' && term.definitionEs ? term.definitionEs : term.definition,
        aliases: term.aliases || [],
        tags: term.tags || []
      }));

      res.json({ success: true, data: terms });
    } catch (error) {
      devLog('api-v1', `Glossary error: ${error}`);
      res.status(500).json({ success: false, error: 'Failed to retrieve glossary' });
    }
  });

  router.get('/expungement-rules', (req: Request, res: Response) => {
    try {
      const state = req.query.state as string;

      let filtered = expungementRules;

      if (state) {
        filtered = filtered.filter((r: ExpungementRule) => 
          r.state?.toLowerCase() === state.toLowerCase()
        );
      }

      res.json({ success: true, data: filtered });
    } catch (error) {
      devLog('api-v1', `Expungement rules error: ${error}`);
      res.status(500).json({ success: false, error: 'Failed to retrieve rules' });
    }
  });

  router.get('/export/charges', async (req: Request, res: Response) => {
    try {
      const format = (req.query.format as string) || 'json';
      const jurisdiction = req.query.jurisdiction as string;

      const currentAuthoritySelectableIds = await getCurrentAuthoritySelectableChargeIds();
      let data = getSelectableCharges().filter((charge) =>
        canOfferCharge(charge) && currentAuthoritySelectableIds.has(charge.id),
      ).map(publicCharge);
      if (jurisdiction) {
        data = data.filter(c => 
          c.jurisdiction.toLowerCase() === jurisdiction.toLowerCase()
        );
      }

      if (format === 'csv') {
        const csv = toCSV(data, ['id', 'name', 'jurisdiction', 'category', 'severity', 'statuteCitation', 'description']);
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="criminal-charges.csv"');
        return res.send(csv);
      }

      res.json(data);
    } catch (error) {
      devLog('api-v1', `Export charges error: ${error}`);
      res.status(500).json({ success: false, error: 'Export failed' });
    }
  });

  router.get('/export/diversion-programs', (req: Request, res: Response) => {
    try {
      const format = (req.query.format as string) || 'json';

      if (format === 'csv') {
        const csv = toCSV(diversionPrograms, ['id', 'name', 'state', 'county', 'type', 'description']);
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="diversion-programs.csv"');
        return res.send(csv);
      }

      res.json(diversionPrograms);
    } catch (error) {
      devLog('api-v1', `Export programs error: ${error}`);
      res.status(500).json({ success: false, error: 'Export failed' });
    }
  });

  router.get('/stats', (req: Request, res: Response) => {
    try {
      const stats = getSearchIndexStats();
      res.json({
        success: true,
        totalDocuments: stats.totalDocuments,
        byType: stats.documentsByType,
        jurisdictions: new Set(getSelectableCharges().map(charge => charge.jurisdiction)).size
      });
    } catch (error) {
      devLog('api-v1', `Stats error: ${error}`);
      res.status(500).json({ success: false, error: 'Failed to retrieve stats' });
    }
  });

  router.get('/schemas', (req: Request, res: Response) => {
    res.json({
      success: true,
      schemas: getSchemaList()
    });
  });

  router.get('/schemas/:name', (req: Request, res: Response) => {
    const name = req.params.name.replace('.json', '');
    const schemaKey = Object.keys(jsonSchemas).find(
      k => k.toLowerCase() === name.toLowerCase()
    );
    
    if (!schemaKey || !(jsonSchemas as any)[schemaKey]) {
      return res.status(404).json({ success: false, error: 'Schema not found' });
    }
    
    res.json((jsonSchemas as any)[schemaKey]);
  });

  app.use('/api/v1', router);
  
  devLog('api-v1', 'Public API v1 routes registered at /api/v1');
}
