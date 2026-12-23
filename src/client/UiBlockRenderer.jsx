import React, { Component, useMemo } from 'react';
import { MarkdownText } from '@deepseek-ai/dsh-client-ui-primitives';
import { parsePartialJson } from '../shared/partial-json.js';
import { ComparisonCard } from './components/ComparisonCard.jsx';
import { CalculatorCard } from './components/CalculatorCard.jsx';
import { ChecklistCard } from './components/ChecklistCard.jsx';
import { MetricsCard } from './components/MetricsCard.jsx';
import { FlowDiagramCard } from './components/FlowDiagramCard.jsx';
import { SvgDiagramCard } from './components/SvgDiagramCard.jsx';
import { OverviewCards } from './components/OverviewCards.jsx';

const TYPE_TITLES = {
  'ui-compare': '方案对比',
  'ui-calc': '参数估算',
  'ui-checklist': '执行清单',
  'ui-metrics': '指标对比',
  'ui-flow': '流程图',
  'ui-svg': '示意图',
  'ui-cards': '要点速览',
};

class WidgetErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <MarkdownText
          text={this.props.rawFence}
          streaming={this.props.streaming}
          labels={this.props.labels}
        />
      );
    }
    return this.props.children;
  }
}

function renderByType(widgetType, data, streaming, inputActions) {
  switch (widgetType) {
    case 'ui-compare':
      return <ComparisonCard data={data} streaming={streaming} inputActions={inputActions} />;
    case 'ui-calc':
      return <CalculatorCard data={data} streaming={streaming} inputActions={inputActions} />;
    case 'ui-checklist':
      return <ChecklistCard data={data} streaming={streaming} inputActions={inputActions} />;
    case 'ui-metrics':
      return <MetricsCard data={data} streaming={streaming} inputActions={inputActions} />;
    case 'ui-flow':
      return <FlowDiagramCard data={data} streaming={streaming} inputActions={inputActions} />;
    case 'ui-svg':
      return <SvgDiagramCard data={data} streaming={streaming} inputActions={inputActions} />;
    case 'ui-cards':
      return <OverviewCards data={data} streaming={streaming} inputActions={inputActions} />;
    default:
      return null;
  }
}

export function UiBlockRenderer({ widgetType, raw, complete, streaming, rawFence, labels, inputActions }) {
  const isLive = Boolean(streaming && !complete);

  const parsed = useMemo(
    () => parsePartialJson(raw, { isComplete: complete }),
    [raw, complete],
  );

  // If streaming has started before the first valid field arrived, show skeleton.
  if (!parsed.ok) {
    if (widgetType === 'ui-svg' && typeof raw === 'string' && /<svg\b/i.test(raw)) {
      if (complete || /<\/svg\s*>/i.test(raw)) {
        return (
          <WidgetErrorBoundary rawFence={rawFence} streaming={isLive} labels={labels}>
            <SvgDiagramCard
              data={{ title: '示意图', svg: raw }}
              streaming={isLive}
              inputActions={inputActions}
            />
          </WidgetErrorBoundary>
        );
      }
      if (isLive) {
        return (
          <div className="diui-widget" aria-busy="true">
            <div className="diui-header">
              <div className="diui-title-group">
                <span className="diui-title">示意图</span>
                <span className="diui-live-pill">
                  <span className="diui-live-dot" />
                  生成中
                </span>
              </div>
            </div>
            <div className="diui-content">
              <div className="diui-svg-pending">
                <div className="diui-skeleton-card" style={{ height: '140px' }} />
                <span className="diui-svg-pending-label">正在绘制示意图…</span>
              </div>
            </div>
          </div>
        );
      }
    }
    if (isLive) {
      return (
        <div className="diui-widget" aria-busy="true">
          <div className="diui-header">
            <div className="diui-title-group">
              <span className="diui-title">{TYPE_TITLES[widgetType] || '交互组件'}</span>
              <span className="diui-live-pill">
                <span className="diui-live-dot" />
                生成中
              </span>
            </div>
          </div>
          <div className="diui-content">
            <div className="diui-skeleton">
              <div className="diui-skeleton-card" />
              <div className="diui-skeleton-card" />
            </div>
          </div>
        </div>
      );
    }
    // Gracefully fall back to stock Markdown code block for malformed completed JSON.
    return <MarkdownText text={rawFence} streaming={false} labels={labels} />;
  }

  const content = renderByType(widgetType, parsed.value, isLive, inputActions);
  if (!content) {
    return <MarkdownText text={rawFence} streaming={false} labels={labels} />;
  }

  return (
    <WidgetErrorBoundary rawFence={rawFence} streaming={isLive} labels={labels}>
      {content}
    </WidgetErrorBoundary>
  );
}
