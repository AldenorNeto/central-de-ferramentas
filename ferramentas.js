// Lista única de ferramentas, usada pelo menu lateral (index.html).
// Para adicionar uma: crie tools/<id>/index.html, a linha aqui e o ícone em icones.js.
// Apps que moram em outro endereço levam `url` (abrem no mesmo quadro).
// Todo app de fora leva `img`: o ícone colorido do próprio app (em icons/apps/), no lugar do traço de icones.js.
// Com `redireciona`, o menu sai da central e vai para o endereço, na mesma aba.
const FERRAMENTAS = [
  { id: 'mixer-de-sons', nome: 'Mixer de sons' },
  { id: 'diferenca-horarios', nome: 'Diferença entre horários' },
  { id: 'contagem-regressiva', nome: 'Contagem regressiva' },
  { id: 'container-redimensionavel', nome: 'Container redimensionável' },
  { id: 'json-minify', nome: 'JSON Minify' },
  { id: 'contador-de-texto', nome: 'Contador de texto' },
  { id: 'receber-colagem', nome: 'Transcrever conversa' },
  { id: 'ajuste-de-prompt', nome: 'Ajuste de prompt' },
  { id: 'resumo-em-anotacao', nome: 'Vídeo para caderno' },
  { id: 'empilhar-fotos', nome: 'Empilhar fotos' },
  // pede login (conta/); os dados vêm do Supabase
  { id: 'memorias', nome: 'Memórias' },
  // soDesktop: não aparece no menu do celular (lá o app de tarefas é instalado à parte)
  { id: 'lista-de-tarefas', img: 'icons/apps/lista-de-tarefas.png', nome: 'Tarefas', url: 'https://aldenorneto.github.io/lista-de-tarefas/', soDesktop: true },
  { id: 'de-camarote', img: 'icons/apps/de-camarote.png', nome: 'De Camarote', url: 'https://aldenorneto.github.io/falas-cruzadas/' },
  { id: 'gravacoes', img: 'icons/apps/gravacoes.png', nome: 'Gravações', url: 'https://aldenorneto.github.io/audio-wrapper-web/' },
  { id: 'leitor-obras', img: 'icons/apps/leitor-obras.png', nome: 'Leitor de obras', url: 'https://aldenorneto-dss.github.io/surviving-the-game-as-a-barbarian-reader/index.html' },
  { id: 'mapa-de-estudos', img: 'icons/apps/mapa-de-estudos.png', nome: 'Mapa de estudos', url: 'https://aldenorneto.github.io/mapa-de-estudos/', redireciona: true },
  // externa: abre em outra aba do navegador (fica atrás de login, que não roda dentro de quadro)
  { id: 'painel', img: 'icons/apps/painel.png', nome: 'Painel', url: 'https://painel-m3.a4f278069.workers.dev/', externa: true },
];
