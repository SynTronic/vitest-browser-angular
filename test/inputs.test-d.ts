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
  readonly width = input(0, { transform: (value: string) => parseInt(value) });
  readonly noScaling = input(false, { alias: 'no-scaling' });
  @Input() title = '';
}

@Component({ selector: 'app-field', template: '' })
class FieldComponent {
  readonly label = input('');
  readonly data = input<unknown>();
}

interface Item {
  id: string;
}

@Component({ selector: 'app-list', template: '' })
class ListComponent<T extends Item> {
  readonly items = input<T[]>([]);
}

test('takes the value type of each kind of signal input', () => {
  render(CardComponent, {
    inputs: { name: 'Ann', size: 1, open: '', value: 'x', width: '4px' },
  });
});

test('takes an object typed as an interface', () => {
  interface CardInputs {
    name: string;
  }
  const inputs: CardInputs = { name: 'Ann' };

  render(CardComponent, { inputs });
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
  // @ts-expect-error the transform of `width` takes a string
  render(CardComponent, { inputs: { width: 4 } });
});

test('checks the other inputs of a component with an `unknown` one', () => {
  render(FieldComponent, { inputs: { label: 'Name', data: {} } });
  // @ts-expect-error `label` is a string
  render(FieldComponent, { inputs: { label: 42 } });
});

test('takes the inputs of a generic component given its type', () => {
  interface User extends Item {
    name: string;
  }
  const items: User[] = [{ id: '1', name: 'Ann' }];

  render(ListComponent<User>, { inputs: { items } });
});

test('takes inputs the class type does not show', () => {
  render(CardComponent, {
    inputs: { 'no-scaling': true, title: 'Profile', elevation: 2 },
  });
});
