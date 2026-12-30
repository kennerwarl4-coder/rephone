/* ============================================================
   CONFIGURAÇÃO CENTRAL — CONSERTA CELULAR
   Tudo que muda no dia a dia fica aqui. Salve e recarregue a página.
   ============================================================ */

/* Links de checkout. Cole o endereço completo, começando com https:// */
const CHECKOUT_ESSENCIAL_URL = '';
const CHECKOUT_COMPLETO_URL = '';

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

  /* Nada é carregado enquanto os campos estiverem vazios. */
  rastreamento: {
    metaPixelId: '',
    utmifyPixelId: '',
    /* Script de UTMs da UTMify. A página já repassa os parâmetros ao checkout
       sozinha; ligue apenas se a UTMify pedir. */
    utmifyScriptUtms: false,
  },
};
