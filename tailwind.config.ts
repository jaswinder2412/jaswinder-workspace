import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'], theme:{extend:{fontFamily:{sans:['Inter','system-ui','-apple-system','Segoe UI','Roboto','sans-serif'],mono:['ui-monospace','SFMono-Regular','Menlo','Consolas','monospace']}}}, plugins:[] } satisfies Config;
