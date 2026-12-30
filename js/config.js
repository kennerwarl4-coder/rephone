/* ============================================================
   CONFIGURAÇÃO CENTRAL — CONSERTA CELULAR
   Tudo que muda no dia a dia fica aqui. Salve e recarregue a página.
   ============================================================ */

/* Links de checkout. Cole o endereço completo, começando com https:// */
const CHECKOUT_ESSENCIAL_URL = 'https://herogateway.com/c/3MNMCB3X/T8G8MA5R';
const CHECKOUT_COMPLETO_URL = 'https://herogateway.com/c/Y83GDYG8/8TCREH95';

window.CONFIG = {
  produto: 'Conserta Celular',

  /* A página escreve o sinal de + antes das fichas ("+100", "+300").
     Se mudar aqui, troque também o <title> e as descrições no topo do index.html. */
  fichas: {
    essencial: 100,
    completo: 300,
    confirmadas: true,
  },

  /* Capítulos do manual de conserto, igual nos dois planos. */
  capitulos: 100,

  /* Preços em reais, com ponto: 14.90 */
  precos: {
    essencial: 14.90,
    completo: 29.90,
  },

  checkout: {
    essencial: CHECKOUT_ESSENCIAL_URL,
    completo: CHECKOUT_COMPLETO_URL,
  },

  /* Aparece no rodapé e nas páginas legais quando os dois campos estiverem preenchidos.
     Exemplos de url: 'mailto:...' ou 'https://wa.me/55...' */
  suporte: {
    texto: '',
    url: '',
  },

  /* Resposta da pergunta "Como recebo o material?" */
  entrega: 'Após a confirmação da compra, o acesso é liberado conforme o processo de entrega configurado na plataforma de pagamento.',

  /* Com "confirmada: false", a seção de garantia e as menções a ela ficam ocultas. */
  garantia: {
    confirmada: true,
    dias: {
      essencial: 7,
      completo: 30,
    },
  },

  /* Nada é carregado enquanto os campos estiverem vazios, nem quando a página é
     aberta no próprio computador (para as prévias não entrarem nos relatórios).
     Ao trocar o pixel, troque também o número no <noscript> do index.html. */
  rastreamento: {
    metaPixelId: '1855322235513408',
    utmifyPixelId: '',
    /* Script de UTMs da UTMify (scripts/utms/latest.js). */
    utmifyScriptUtms: true,
  },
};
