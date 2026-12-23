import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';

const isWatch = process.env.ROLLUP_WATCH === 'true';

export default {
  input: 'src/another-power-flow-card-ha.ts',
  output: {
    file: 'dist/another-power-flow-card-ha.js',
    format: 'es',
    sourcemap: isWatch,
    inlineDynamicImports: true,
  },
  plugins: [
    resolve({
      browser: true,
    }),
    commonjs(),
    json(),
    typescript({
      tsconfig: './tsconfig.json',
      exclude: ['tests/**'],
    }),
    !isWatch &&
      terser({
        format: {
          comments: false,
        },
      }),
  ].filter(Boolean),
};
