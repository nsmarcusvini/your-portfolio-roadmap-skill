# Progresso com Supabase (opcional)

Sem Supabase o site funciona: a página de Estudos mostra o plano com o progresso vazio. Com ele, a pessoa marca tópicos, entregáveis, certificações, habilidades e horas num admin em `/admin` (que só existe no `npm run dev`, nunca no site publicado), e o build da Vercel lê o progresso.

Quem cria contas e projetos é a pessoa. Você explica, prepara os arquivos e confere. Nunca peça, use ou grave a chave `service_role`.

## Como funciona a segurança

- As tabelas estão em `supabase/migrations/`. Todo mundo pode **ler** (o site é público).
- **Escrever** só é possível para o usuário dono, registrado na tabela `private.site_owner`. As políticas de RLS perguntam `private.is_owner()`; a página de admin não é o portão, o banco é.
- O site usa só a chave pública (anon / publishable).

## Passo a passo (para a pessoa)

1. Criar uma conta em supabase.com e um projeto (o plano gratuito basta; projetos gratuitos parados podem ser pausados, confira a política atual na página de preços).
2. Aplicar as migrations, de um destes jeitos:
   - **SQL Editor** do painel: colar e rodar `supabase/migrations/20261127210000_studies_progress.sql` e depois `20261127230000_owner_write_policies.sql`, nessa ordem;
   - ou **CLI**: `npx supabase login`, `npx supabase link --project-ref <ref>`, `npx supabase db push`.
3. **Authentication → Users → Add user**: criar o usuário com o e-mail da pessoa.
4. **Authentication → Sign In / Providers**: desligar "Allow new users to sign up" (o admin também não cria usuário, mas não dependa só disso).
5. **Authentication → URL Configuration**: em Redirect URLs, adicionar `http://localhost:4321/admin`.
6. No **SQL Editor**, registrar o dono (troque o e-mail):
   ```sql
   insert into private.site_owner (user_id)
   select id from auth.users where email = 'email-da-pessoa@exemplo.com';
   ```
7. **Project Settings → API**: copiar a URL do projeto e a chave anon/publishable para um `.env` (copie de `.env.example`):
   ```
   PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
   PUBLIC_SUPABASE_ANON_KEY=<chave anon>
   ```
8. `npm run dev`, abrir `http://localhost:4321/admin`, pedir o link mágico e entrar.
9. Na **Vercel** (Settings → Environment Variables): `SUPABASE_URL` e `SUPABASE_ANON_KEY` com os mesmos valores, sem o prefixo `PUBLIC_`. Assim o build lê o progresso. Se as variáveis existirem e o Supabase falhar, o build falha de propósito (melhor que publicar a página vazia).
10. Opcional: criar um **Deploy Hook** na Vercel (Settings → Git → Deploy Hooks) e pôr a URL em `PUBLIC_VERCEL_DEPLOY_HOOK` no `.env` local. O botão "Publicar site" do admin passa a disparar o redeploy. Essa variável fica só no `.env` local, nunca na Vercel.

## Antes de marcar o primeiro progresso

Rode `npm run lock-ids`. A partir daí o validador barra qualquer mudança que deixaria progresso salvo órfão (veja `data-model.md`).
