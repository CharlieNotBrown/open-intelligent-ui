import { AssistantNodeView } from './AssistantNodeView.jsx';
import { PromptToggleButton } from './PromptToggleButton.jsx';
import { reportDebug } from './debug.js';

export const inject = ['slots'];

export function apply(ctx) {
  reportDebug('plugin-apply', { hasSlots: Boolean(ctx?.slots) });

  try {
    ctx.slots.inject('conversation.input.left', () => {
      try {
        ctx.slots.register(
          {
            name: 'conversation.input.left',
            id: 'intelligent-ui-prompt-toggle',
            order: 0,
          },
          PromptToggleButton,
        );
        reportDebug('registered-toggle', { id: 'intelligent-ui-prompt-toggle' });
      } catch (err) {
        reportDebug('slot-register-error', {
          slot: 'conversation.input.left',
          message: String(err?.message || err),
          stack: String(err?.stack || ''),
        });
      }
    });
  } catch (err) {
    reportDebug('slot-register-error', {
      slot: 'conversation.input.left',
      phase: 'inject',
      message: String(err?.message || err),
      stack: String(err?.stack || ''),
    });
  }

  try {
    ctx.slots.inject('conversation.chat.node', () => {
      try {
        ctx.slots.register(
          {
            name: 'conversation.chat.node',
            key: 'assistant-step',
            priority: -1,
            locale: 'chat',
          },
          AssistantNodeView,
        );
        reportDebug('registered-assistant-node', { key: 'assistant-step', priority: -1 });
      } catch (err) {
        reportDebug('slot-register-error', {
          slot: 'conversation.chat.node',
          message: String(err?.message || err),
          stack: String(err?.stack || ''),
        });
      }
    });
  } catch (err) {
    reportDebug('slot-register-error', {
      slot: 'conversation.chat.node',
      phase: 'inject',
      message: String(err?.message || err),
      stack: String(err?.stack || ''),
    });
  }
}
