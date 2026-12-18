/// <reference types="vite/client" />
import { exports } from '../package.json';

const sourceFiles = Object.keys(import.meta.glob('../src/*.ts'));

test.each(Object.keys(exports))(
  'the "%s" export is built from a source file',
  entry => {
    const name = entry === '.' ? 'index' : entry.replace('./', '');

    expect(sourceFiles).toContain(`../src/${name}.ts`);
  },
);
