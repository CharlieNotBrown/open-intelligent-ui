import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  registerAppTool,
  registerAppResource,
  RESOURCE_MIME_TYPE,
} from '@modelcontextprotocol/ext-apps/server';
import { z } from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_URI = 'ui://visual-expression/widget.html';
const DEFAULT_HTML_PATH = path.join(__dirname, 'dist', 'app.html');

const RESOURCE_META = {
  ui: {
    prefersBorder: false,
  },
  'com.google.antigravity/ui': {
    scrollable: false,
  },
};

const TOOL_META = {
  ui: {
    resourceUri: APP_URI,
  },
};

const tagToneEnum = z.enum(['success', 'warning', 'primary', 'danger', 'muted']);

const server = new McpServer({
  name: 'visual-expression-ui',
  version: '3.0.0',
});

registerAppResource(
  server,
  'Visual Expression Warm Tactile UI',
  APP_URI,
  {
    description: 'Warm Tactile interactive chat component renderer (comparison, calculator, checklist, metrics, cards).',
    mimeType: RESOURCE_MIME_TYPE,
    _meta: RESOURCE_META,
  },
  async () => {
    const htmlPath = process.env.VISUAL_UI_HTML || DEFAULT_HTML_PATH;
    const html = await fs.readFile(htmlPath, 'utf-8');
    return {
      contents: [
        {
          uri: APP_URI,
          mimeType: RESOURCE_MIME_TYPE,
          text: html,
          _meta: RESOURCE_META,
        },
      ],
    };
  },
);

// 1. Comparison Cards
registerAppTool(
  server,
  'render_comparison',
  {
    title: 'Render Comparison Cards',
    description:
      'Render Warm Tactile interactive comparison cards inline in chat. Supports optional lens/scenario tabs that dynamically shift the recommended badge and bars, pros/cons semantic pills, card selection, and one-click context feedback.',
    inputSchema: {
      title: z.string().describe('Short title (<=18 chars recommended)'),
      subtitle: z.string().optional().describe('Optional short subtitle pill'),
      options: z
        .array(
          z.object({
            id: z.string(),
            name: z.string(),
            headline: z.string().optional().describe('Short key value or label, e.g. ¥42 or ~20ms'),
            headlineUnit: z.string().optional().describe('Unit beside headline, e.g. /月'),
            summary: z.string().optional().describe('One-line concise note (<=24 chars)'),
            badge: z.string().optional().describe('Short status badge, e.g. 推荐'),
            recommended: z.boolean().optional(),
            score: z.number().min(0).max(100).optional().describe('Relative bar percentage 0-100'),
            pros: z.array(z.string()).max(4).optional().describe('Short advantage pills (green)'),
            cons: z.array(z.string()).max(4).optional().describe('Short caveat pills (amber)'),
          }),
        )
        .min(2)
        .max(4),
      lenses: z
        .array(
          z.object({
            id: z.string(),
            label: z.string(),
            recommendedId: z.string().optional(),
            scores: z.record(z.string(), z.number()).optional(),
          }),
        )
        .max(4)
        .optional()
        .describe('Optional evaluation dimension tabs to highlight different winners'),
    },
    _meta: TOOL_META,
  },
  async (args) => {
    const names = args.options.map((o) => o.name).join(' vs ');
    return {
      content: [
        {
          type: 'text',
          text: `已渲染对比卡：${args.title}（${names}）`,
        },
      ],
      structuredContent: {
        kind: 'comparison',
        ...args,
      },
    };
  },
);

// 2. Live Calculator / Parameter Lab
registerAppTool(
  server,
  'render_calculator',
  {
    title: 'Render Interactive Calculator',
    description:
      'Render a Warm Tactile interactive calculator / what-if slider lab inline in chat. Formulas are safely evaluated locally (no eval; supports + - * / % ^, comparisons, ternary ? :, && || !, and min/max/round/ceil/floor/abs/sqrt/pow/clamp).',
    inputSchema: {
      title: z.string(),
      subtitle: z.string().optional(),
      inputs: z
        .array(
          z.object({
            id: z.string().describe('Identifier usable in output formulas'),
            label: z.string(),
            type: z.enum(['slider', 'toggle', 'select']).default('slider'),
            min: z.number().optional(),
            max: z.number().optional(),
            step: z.number().optional(),
            default: z.union([z.number(), z.boolean(), z.string()]).optional(),
            unit: z.string().optional(),
            onLabel: z.string().optional(),
            offLabel: z.string().optional(),
            options: z
              .array(
                z.object({
                  label: z.string(),
                  value: z.union([z.number(), z.string()]),
                }),
              )
              .optional(),
          }),
        )
        .min(1)
        .max(4),
      outputs: z
        .array(
          z.object({
            id: z.string().describe('Identifier usable in later formulas and highlightWhen'),
            label: z.string(),
            formula: z.string().describe('Safe math expression referencing input/output ids; avoid premature round()'),
            prefix: z.string().optional(),
            suffix: z.string().optional(),
            decimals: z.number().int().min(0).max(6).optional().describe('Optional fixed decimals (e.g. 2 for currency, 0 for integers); omit for adaptive precision'),
            note: z.string().optional().describe('Short label beside the value'),
            highlightWhen: z
              .string()
              .optional()
              .describe('Boolean expression, e.g. fn <= ct'),
            highlightLabel: z.string().optional().describe('Badge label when highlighted, default 推荐'),
            tags: z
              .array(
                z.object({
                  text: z.string(),
                  tone: tagToneEnum.default('muted'),
                }),
              )
              .max(4)
              .optional(),
          }),
        )
        .min(1)
        .max(4),
    },
    _meta: TOOL_META,
  },
  async (args) => {
    const outLabels = args.outputs.map((o) => o.label).join(' / ');
    return {
      content: [
        {
          type: 'text',
          text: `已渲染交互估算器：${args.title}（${outLabels}）`,
        },
      ],
      structuredContent: {
        kind: 'calculator',
        ...args,
      },
    };
  },
);

// 3. Actionable Checklist
registerAppTool(
  server,
  'render_checklist',
  {
    title: 'Render Actionable Checklist',
    description:
      'Render a Warm Tactile interactive checklist inline in chat with live progress bar, optional one-line copyable commands, semantic tags, and feedback of completed/remaining steps.',
    inputSchema: {
      title: z.string(),
      subtitle: z.string().optional(),
      items: z
        .array(
          z.object({
            id: z.string(),
            title: z.string(),
            detail: z.string().optional(),
            tag: z.string().optional(),
            tagTone: tagToneEnum.optional(),
            command: z.string().optional().describe('Optional single-line command with copy button'),
            checked: z.boolean().optional(),
          }),
        )
        .min(1)
        .max(12),
    },
    _meta: TOOL_META,
  },
  async (args) => {
    return {
      content: [
        {
          type: 'text',
          text: `已渲染执行清单：${args.title}（共 ${args.items.length} 项）`,
        },
      ],
      structuredContent: {
        kind: 'checklist',
        ...args,
      },
    };
  },
);

// 4. Compact Metrics Strip
registerAppTool(
  server,
  'render_metrics',
  {
    title: 'Render Metrics Bar Chart',
    description:
      'Render a Warm Tactile horizontal metric comparison strip inline in chat with sorting chips (default/asc/desc), automatic best-value highlight badge, and click-to-ask context feedback.',
    inputSchema: {
      title: z.string(),
      subtitle: z.string().optional(),
      unit: z.string().optional(),
      decimals: z.number().int().min(0).max(6).optional().describe('Optional fixed decimals; omit for adaptive precision'),
      lowerIsBetter: z.boolean().optional(),
      items: z
        .array(
          z.object({
            id: z.string(),
            label: z.string(),
            value: z.number(),
            displayValue: z.string().optional(),
            note: z.string().optional(),
            badge: z.string().optional(),
            badgeTone: tagToneEnum.optional(),
          }),
        )
        .min(2)
        .max(8),
    },
    _meta: TOOL_META,
  },
  async (args) => {
    return {
      content: [
        {
          type: 'text',
          text: `已渲染指标对比条：${args.title}（共 ${args.items.length} 项）`,
        },
      ],
      structuredContent: {
        kind: 'metrics',
        ...args,
      },
    };
  },
);

// 5. Structured Overview Cards
registerAppTool(
  server,
  'render_cards',
  {
    title: 'Render Overview Cards',
    description:
      'Render a Warm Tactile grid of structured summary cards inline in chat ONLY for unordered parallel item collections (e.g., tool/book/plugin catalogs) or when the user explicitly requests overview cards. Do NOT use this for step-by-step explanations, science/principle breakdowns, or causal tutorials—use narrative prose with inline micro-tables and colored Mermaid micro-diagrams instead.',
    inputSchema: {
      title: z.string(),
      subtitle: z.string().optional(),
      items: z
        .array(
          z.object({
            id: z.string(),
            title: z.string(),
            summary: z.string().optional(),
            group: z.string().optional().describe('Optional group label for filter chips'),
            badge: z.string().optional(),
            badgeTone: tagToneEnum.optional(),
            tags: z
              .array(
                z.union([
                  z.string(),
                  z.object({
                    text: z.string(),
                    tone: tagToneEnum.default('muted'),
                  }),
                ]),
              )
              .max(4)
              .optional(),
          }),
        )
        .min(2)
        .max(9),
    },
    _meta: TOOL_META,
  },
  async (args) => {
    return {
      content: [
        {
          type: 'text',
          text: `已渲染要点速览卡：${args.title}（共 ${args.items.length} 项）`,
        },
      ],
      structuredContent: {
        kind: 'cards',
        ...args,
      },
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error('[visual-expression-ui] Fatal error:', err);
  process.exit(1);
});
