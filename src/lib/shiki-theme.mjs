export default {
  name: 'site-drawing',
  type: 'light',
  colors: {
    'editor.background': '#F7F6F3',
    'editor.foreground': '#111111',
  },
  tokenColors: [
    { settings: { foreground: '#111111', background: '#F7F6F3' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#555555', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'keyword.operator.logical', 'keyword.control'], settings: { foreground: '#111111', fontStyle: 'bold' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#2B2B2B' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'support.constant'], settings: { foreground: '#111111' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call.generic'], settings: { foreground: '#111111' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.class', 'support.type'], settings: { foreground: '#111111', fontStyle: '' } },
    { scope: ['variable.parameter', 'meta.function.parameters'], settings: { foreground: '#2B2B2B' } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: '#555555' } },
    { scope: ['entity.name.tag', 'entity.other.attribute-name'], settings: { foreground: '#111111' } },
    { scope: ['markup.inserted'], settings: { foreground: '#2B2B2B' } },
    { scope: ['markup.deleted'], settings: { foreground: '#555555' } },
  ],
};
