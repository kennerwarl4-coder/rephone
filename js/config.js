/* ============================================================
   CONFIGURAÇÃO CENTRAL — MONTESSORI DESDE O BERÇO
   Tudo que muda no dia a dia fica aqui. Salve e recarregue a página.
   ============================================================ */

/* Links de checkout. Cole o endereço completo, começando com https:// */
const CHECKOUT_ESSENCIAL_URL = 'https://herogateway.com/c/9WV7MADZ/GJC49FJJ';
const CHECKOUT_COMPLETO_URL = 'https://herogateway.com/c/6CCHEFYS/ZVG3QLDW';

window.CONFIG = {
  produto: 'Montessori Desde o Berço',

  /* Escopo do material digital em PDF.
     Se mudar algum número aqui, atualize também o <title> e as meta tags no index.html. */
  conteudo: {
    fichas: 120,
    paginasBonus: 95,
    modulos: 10,
    bonus: 5,
    confirmado: true,
  },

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
    texto: 'WhatsApp (11) 96282-6656',
    url: 'https://wa.me/5511962826656?text=Oi!%20Tenho%20uma%20d%C3%BAvida%20sobre%20o%20Montessori%20Desde%20o%20Ber%C3%A7o.',
  },

  /* Resposta da pergunta "Como recebo o material?" */
  entrega: 'Após a confirmação do pagamento, o acesso ao Manual Visual Interativo, às 120 fichas ilustradas e (no Plano Completo) ao App Desde o Berço e aos 5 bônus é liberado conforme o processo de entrega da plataforma de pagamento. Você pode acessar pelo celular, tablet ou computador.',

  /* Com "confirmada: false", a seção de garantia e as menções a ela ficam ocultas. */
  garantia: {
    confirmada: true,
    dias: {
      essencial: 7,
      completo: 7,
    },
  },

  /* Nada é carregado enquanto os campos estiverem vazios, nem quando a página é
     aberta no próprio computador (para as prévias não entrarem nos relatórios).
     Ao definir o Meta Pixel, adicione também o <noscript> no index.html. */
  rastreamento: {
    metaPixelId: '',
    utmifyPixelId: '',
    /* Script de UTMs da UTMify (scripts/utms/latest.js). */
    utmifyScriptUtms: true,
  },
};
