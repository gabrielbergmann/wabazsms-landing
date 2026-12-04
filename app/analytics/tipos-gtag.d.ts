// Tipos mínimos da Google tag (gtag.js) usados pelo site.
type ComandoGtag =
  | [comando: 'js', data: Date]
  | [comando: 'config', idMedicao: string]
  | [comando: 'consent', acao: 'default' | 'update', sinais: Record<string, 'granted' | 'denied'>]
  | [comando: 'event', nome: string, parametros: Record<string, string>];

interface Window {
  dataLayer?: unknown[];
  gtag?: (...comando: ComandoGtag) => void;
}
