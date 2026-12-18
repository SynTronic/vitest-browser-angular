import { Component, input } from '@angular/core';

/** Its text spans two children, so the host is the deepest element holding all of it. */
@Component({
  selector: 'app-status-panel',
  template: `
    <h2>{{ title() }}</h2>
    <p>{{ status() }}</p>
  `,
})
export class StatusPanelComponent {
  readonly title = input('Upload');
  readonly status = input('Loading');
}
