// Conexão com o Supabase, o mesmo projeto (e a mesma sessão) do app de tarefas.
// Só conta/ e tools/memorias/ carregam isto. O menu e as outras ferramentas não carregam.
//
// supabase-js-2.45.4.js é o arquivo dist/umd/supabase.js do pacote do npm (MIT), copiado sem mudança:
// sha256 8596965fe918e656600a1b568d3a168f5c0d3d22a600886bb6f44a6555db01e7
const SUPABASE_URL = 'https://pnojsmnslhzmiizghfdh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_mV-yEkVoNrkL-F3nRQ5u-g_Pd-VzNNP';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    // sem o lock entre abas, que quando fica preso deixa a tela esperando (igual ao app de tarefas)
    lock: (_nome, _espera, fn) => fn(),
    // a volta do GitHub traz um código de uso único em vez da sessão no endereço
    flowType: 'pkce',
  },
  global: { fetch: (url, op) => fetch(url, { ...op, cache: 'no-store' }) },
});
