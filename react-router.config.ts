import type { Config } from '@react-router/dev/config';
import { caminhosPreRenderizados } from './app/seo/rotas';

// Site estático: cada caminho vira HTML no build (RF-SITE-01, spec 001 ADR-001).
export default {
  ssr: false,
  prerender: () => [...caminhosPreRenderizados],
} satisfies Config;
