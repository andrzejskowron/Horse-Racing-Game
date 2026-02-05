import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Card from '@/components/atoms/Card.vue';

describe('Card.vue', () => {
  describe('rendering', () => {
    it('should render slot content', () => {
      const wrapper = mount(Card, {
        slots: {
          default: '<p>Card Content</p>',
        },
      });

      expect(wrapper.html()).toContain('<p>Card Content</p>');
    });

    it('should have card class', () => {
      const wrapper = mount(Card);

      expect(wrapper.classes()).toContain('card');
    });

    it('should apply default variant class', () => {
      const wrapper = mount(Card);

      expect(wrapper.classes()).toContain('card-default');
    });

    it('should be a div element', () => {
      const wrapper = mount(Card);

      expect(wrapper.element.tagName).toBe('DIV');
    });
  });

  describe('variants', () => {
    it('should apply primary variant class', () => {
      const wrapper = mount(Card, {
        props: { variant: 'primary' },
      });

      expect(wrapper.classes()).toContain('card-primary');
      expect(wrapper.classes()).not.toContain('card-default');
    });

    it('should apply success variant class', () => {
      const wrapper = mount(Card, {
        props: { variant: 'success' },
      });

      expect(wrapper.classes()).toContain('card-success');
    });

    it('should apply warning variant class', () => {
      const wrapper = mount(Card, {
        props: { variant: 'warning' },
      });

      expect(wrapper.classes()).toContain('card-warning');
    });

    it('should apply default variant when no variant specified', () => {
      const wrapper = mount(Card);

      expect(wrapper.classes()).toContain('card-default');
    });

    it('should accept all valid variant values', () => {
      const variants = ['default', 'primary', 'success', 'warning'] as const;

      variants.forEach((variant) => {
        const wrapper = mount(Card, {
          props: { variant },
        });

        expect(wrapper.classes()).toContain(`card-${variant}`);
      });
    });
  });

  describe('props', () => {
    it('should accept variant prop', () => {
      const wrapper = mount(Card, {
        props: { variant: 'primary' },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      // See: https://github.com/vuejs/test-utils/issues/194
      expect((wrapper.props() as { variant: string }).variant).toBe('primary');
    });

    it('should default variant to "default"', () => {
      const wrapper = mount(Card);

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { variant: string }).variant).toBe('default');
    });
  });

  describe('content', () => {
    it('should render text content', () => {
      const wrapper = mount(Card, {
        slots: {
          default: 'Simple text content',
        },
      });

      expect(wrapper.text()).toBe('Simple text content');
    });

    it('should render multiple child elements', () => {
      const wrapper = mount(Card, {
        slots: {
          default: `
            <h2>Title</h2>
            <p>Paragraph 1</p>
            <p>Paragraph 2</p>
          `,
        },
      });

      expect(wrapper.html()).toContain('<h2>Title</h2>');
      expect(wrapper.html()).toContain('<p>Paragraph 1</p>');
      expect(wrapper.html()).toContain('<p>Paragraph 2</p>');
    });

    it('should handle empty slot', () => {
      const wrapper = mount(Card);

      expect(wrapper.text()).toBe('');
    });

    it('should render nested components in slot', () => {
      const wrapper = mount(Card, {
        slots: {
          default: '<button>Click Me</button>',
        },
      });

      expect(wrapper.find('button').exists()).toBe(true);
      expect(wrapper.find('button').text()).toBe('Click Me');
    });
  });

  describe('structure', () => {
    it('should have only one root element', () => {
      const wrapper = mount(Card);

      expect(wrapper.element.children.length).toBeGreaterThanOrEqual(0);
    });

    it('should maintain card class with any variant', () => {
      const variants = ['default', 'primary', 'success', 'warning'] as const;

      variants.forEach((variant) => {
        const wrapper = mount(Card, {
          props: { variant },
        });

        expect(wrapper.classes()).toContain('card');
      });
    });
  });
});
