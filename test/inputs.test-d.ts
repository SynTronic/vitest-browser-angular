import {
  booleanAttribute,
  Component,
  Directive,
  Input,
  input,
  model,
  signal,
} from '@angular/core';
import { render } from '../src';

@Directive({ selector: '[appElevation]' })
class ElevationDirective {
  readonly elevation = input(0);
}

@Component({
  selector: 'app-card',
  template: '',
  hostDirectives: [{ directive: ElevationDirective, inputs: ['elevation'] }],
})
class CardComponent {
  readonly name = input('');
  readonly size = input.required<number>();
  readonly open = input(false, { transform: booleanAttribute });
  readonly value = model('');
  readonly noScaling = input(false, { alias: 'no-scaling' });
  @Input() title = '';
}

@Component({ selector: 'app-field', template: '' })
class FieldComponent {
  readonly label = input('');
  readonly data = input<unknown>();
}

test('takes the value type of each kind of signal input', () => {
  render(CardComponent, {
    inputs: { name: 'Ann', size: 1, open: '', value: 'x' },
  });
});

test('takes a signal of the value', () => {
  render(CardComponent, { inputs: { name: signal('Ann'), size: signal(1) } });
});

test('rejects a wrong value', () => {
  // @ts-expect-error `name` is a string
  render(CardComponent, { inputs: { name: 42 } });
  // @ts-expect-error `size` is a number
  render(CardComponent, { inputs: { size: '1' } });
  // @ts-expect-error `value` is a string
  render(CardComponent, { inputs: { value: 42 } });
  // @ts-expect-error `name` is a string
  render(CardComponent, { inputs: { name: signal(42) } });
});

test('takes the other inputs of a component with an `unknown` one', () => {
  render(FieldComponent, { inputs: { label: 'Name', data: {} } });
});

test('takes inputs the class type does not show', () => {
  render(CardComponent, {
    inputs: { 'no-scaling': true, title: 'Profile', elevation: 2 },
  });
});
