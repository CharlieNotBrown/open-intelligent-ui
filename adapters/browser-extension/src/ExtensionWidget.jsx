import React, { Component } from 'react';
import { WidgetMetaContext } from '../../../src/client/components/WidgetShell.jsx';
import { ComparisonCard } from '../../../src/client/components/ComparisonCard.jsx';
import { CalculatorCard } from '../../../src/client/components/CalculatorCard.jsx';
import { ChecklistCard } from '../../../src/client/components/ChecklistCard.jsx';
import { MetricsCard } from '../../../src/client/components/MetricsCard.jsx';
import { FlowDiagramCard } from '../../../src/client/components/FlowDiagramCard.jsx';
import { SvgDiagramCard } from '../../../src/client/components/SvgDiagramCard.jsx';
import { OverviewCards } from '../../../src/client/components/OverviewCards.jsx';

const TYPE_TITLES = {
  'ui-compare': '方案对比',
  'ui-calc': '参数估算',
  'ui-checklist': '执行清单',
  'ui-metrics': '指标对比',
  'ui-flow': '流程图',
  'ui-svg': '示意图',
  'ui-cards': '要点速览',
};

class ExtErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onCrash?.();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

function renderCard(widgetType, data, streaming, inputActions) {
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

export function ExtensionWidget({
  widgetType,
  data,
  parsedOk,
  streaming,
  showingSource,
  inputActions,
  onToggleSource,
  onCrash,
}) {
  if (showingSource) {
    return (
      <div className="oiui-source-bar">
        <span className="oiui-source-label">
          {TYPE_TITLES[widgetType] || '交互组件'} · 正在查看原始代码
        </span>
        <button type="button" className="diui-chip is-active" onClick={onToggleSource}>
          返回卡片视图
        </button>
      </div>
    );
  }

  const body =
    parsedOk && data ? (
      <WidgetMetaContext.Provider value={{ onToggleSource }}>
        <ExtErrorBoundary onCrash={onCrash}>
          {renderCard(widgetType, data, streaming, inputActions)}
        </ExtErrorBoundary>
      </WidgetMetaContext.Provider>
    ) : !streaming ? (
      <div className="oiui-source-bar">
        <span className="oiui-source-label">
          {TYPE_TITLES[widgetType] || '交互组件'} · JSON 格式异常，已保留原文
        </span>
        <button type="button" className="diui-chip" onClick={onToggleSource}>
          查看源码
        </button>
      </div>
    ) : (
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

  return <div className="oiui-ext-wrap">{body}</div>;
}
