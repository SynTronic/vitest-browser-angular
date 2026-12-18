import { signal } from '@angular/core';
import { onTestFinished } from 'vitest';
import { render } from '../src';
import { AboutComponent } from './components/about.component';
import { HomeComponent } from './components/home.component';
import { StatusPanelComponent } from './components/status-panel.component';

/** Adds a line of text to `<body>`, beside whatever the test renders. */
function addBanner(text: string) {
  const banner = document.createElement('p');
  banner.textContent = text;
  document.body.prepend(banner);
  onTestFinished(() => banner.remove());
  return banner;
}

// `<body>` keeps the test id an earlier render gave it.
beforeEach(() => document.body.removeAttribute('data-testid'));

test('locator still finds the component after its text changes', async () => {
  const title = signal('Upload');
  const { locator } = await render(StatusPanelComponent, {
    inputs: { title },
  });
  await expect.element(locator.getByText('Upload')).toBeVisible();

  title.set('Download');

  await expect.element(locator.getByText('Download')).toBeVisible();
});

test('screen queries still resolve after the text beside the component changes', async () => {
  const banner = addBanner('Saving');
  const screen = await render(StatusPanelComponent);

  banner.textContent = 'Saved';

  await expect.element(screen.getByText('Loading')).toBeVisible();
});

test('screen queries still resolve after the text beside a routed component changes', async () => {
  const banner = addBanner('Saving');
  const screen = await render(HomeComponent, { withRouting: true });

  banner.textContent = 'Saved';

  await expect.element(screen.getByText('Home Page')).toBeVisible();
});

test('locator of a routed component finds it again after leaving and returning', async () => {
  const { locator, routerHarness } = await render(HomeComponent, {
    withRouting: {
      routes: [
        { path: 'home', component: HomeComponent },
        { path: 'about', component: AboutComponent },
      ],
      initialRoute: '/home',
    },
  });

  await routerHarness!.navigateByUrl('/about');
  await expect.element(locator).not.toBeInTheDocument();
  await routerHarness!.navigateByUrl('/home');

  await expect.element(locator).toBeVisible();
});

test('a test id already on the base element is kept', async () => {
  const baseElement = document.createElement('section');
  baseElement.setAttribute('data-testid', 'own-id');
  document.body.append(baseElement);
  onTestFinished(() => baseElement.remove());

  await render(StatusPanelComponent, { baseElement });

  expect(baseElement.getAttribute('data-testid')).toBe('own-id');
});
