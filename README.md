# Cledson Cred — Landing Page

Site da **Cledson Cred**: transformar o limite do cartão de crédito em dinheiro, com simulação pelo WhatsApp.

- WhatsApp: (79) 99638-5417
- Instagram: [@cledson_jc](https://instagram.com/cledson_jc)

Feito em **Next.js (App Router) + TypeScript**, CSS próprio, sem dependências pesadas — rápido no celular, que é onde o cliente vai abrir.

## Como rodar

```bash
npm install
npm run dev     # desenvolvimento, http://localhost:3000
npm run build   # build de produção
npm start       # roda o build
```

## Onde trocar as informações

Tudo fica em **`lib/config.ts`**:

- `whatsappNumero` / `whatsappExibicao` — telefone do WhatsApp
- `instagram` / `instagramUrl` — Instagram
- `siteUrl` — URL final do site (trocar quando tiver domínio próprio)

> O simulador não mostra taxa: o cliente escolhe valor e parcelas e recebe as condições do Cledson no WhatsApp.

## Estrutura

```
app/
  layout.tsx    metadata/SEO, JSON-LD, lang pt-BR
  page.tsx      hero, como funciona, simulador, vantagens, FAQ, CTA, rodapé
  globals.css   identidade verde + azul-marinho do panfleto
  sitemap.ts    sitemap.xml automático
  robots.ts     robots.txt automático
components/
  Simulador.tsx simulador interativo (valor, parcelas, botão pro WhatsApp)
lib/
  config.ts     telefone, Instagram, local de atendimento e textos-base
```

## Como publicar (deploy na Vercel)

1. Suba o projeto pra um repositório no GitHub.
2. Crie conta em [vercel.com](https://vercel.com) e importe o repositório — a Vercel reconhece Next.js sozinha, sem configuração.
3. Compre/registre um domínio próprio (ex.: `cledsoncred.com.br` no Registro.br) e conecte na Vercel em **Settings → Domains**.
4. Atualize `siteUrl` em `lib/config.ts` com o domínio real e faça um novo deploy.

## Como aparecer no Google

O site já sai com o básico de SEO: título e descrição otimizados, Open Graph, dados estruturados (JSON-LD), `sitemap.xml`, `robots.txt`, textos com termos que o cliente busca ("transformar limite do cartão em dinheiro", crédito em Sergipe) e carregamento rápido.

Pra aparecer de verdade nas buscas, os próximos passos são:

1. **Domínio próprio** — site com domínio próprio passa confiança e é o que o Google indexa melhor.
2. **Google Search Console** ([search.google.com/search-console](https://search.google.com/search-console)) — cadastre o domínio e envie o `sitemap.xml`. É assim que o Google fica sabendo que o site existe.
3. **Perfil da Empresa no Google** ([google.com/business](https://www.google.com/business)) — cadastro gratuito que faz a Cledson Cred aparecer no Google Maps e nas buscas locais ("crédito perto de mim"). É o passo mais importante pra cliente da região.
4. **Google Ads × AdSense** — atenção à diferença:
   - **Google Ads** é anunciar pagando: o anúncio da Cledson Cred aparece no topo da busca quando alguém procura por crédito. É o caminho pra captar cliente rápido.
   - **AdSense** é o contrário: ganhar dinheiro exibindo anúncio dos outros no seu site. Não serve pra vender o serviço.
   - Pra esse negócio, o caminho é **SEO local + Perfil da Empresa + Google Ads** (se quiser acelerar). Serviços financeiros têm regras próprias no Google Ads (verificação do anunciante e políticas de empréstimo pessoal) — leia as políticas antes de anunciar pra não ter a conta suspensa.

## Avisos de honestidade (já estão na página)

- Nenhuma taxa, prazo ou aprovação é prometida no site: condições são confirmadas na simulação, antes de fechar.
- Rodapé informa que a Cledson Cred não é banco nem instituição financeira, e incentiva o uso consciente do crédito.
- Não há depoimentos, números de clientes ou CNPJ inventados. Quando tiver esses dados reais, dá pra adicionar.
