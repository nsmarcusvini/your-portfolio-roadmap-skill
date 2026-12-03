# Referências e pesquisa de vagas

## Uma referência por tópico (`src/data/study-refs.ts`)

```ts
"f-css.2": { title: "MDN: Basic concepts of flexbox", url: "https://developer.mozilla.org/…", kind: 'docs' },
```

- **Uma e só uma** por tópico, com a chave igual ao id do tópico.
- Ordem de preferência: documentação oficial (`docs`), depois um artigo clássico ou guia de referência (`article`), depois um vídeo (`video`) quando ele for de fato o melhor material.
- Gratuita e sem login. Nada de paywall, curso pago ou página que pede cadastro.
- Estável: domínio do projeto, da fundação ou de um autor conhecido. Evite agregadores, encurtadores e posts de rede social.
- O título diz a fonte e o assunto: `"MDN: Using CSS grid"`, `"web.dev: Largest Contentful Paint"`.
- Escolha pelo conteúdo, não pelo nome: abra a página (ferramenta de fetch) e confira que ela cobre o tópico.

### Verificar

```bash
npm run check-refs
```

Faz GET em cada URL seguindo redirecionamentos e exige HTTP 200 no fim. Vídeos do YouTube são conferidos pelo endpoint oEmbed (o YouTube responde 200 até para vídeo removido). Para cada erro: troque a URL e rode de novo. Aviso de redirecionamento: prefira a URL final.

Alguns sites bloqueiam robôs (403) mas abrem no navegador. Nesse caso, troque por outra fonte em vez de deixar uma referência que o verificador não confirma.

Páginas montadas por JavaScript (comum em sites de certificação) respondem 200 mas chegam vazias na ferramenta de fetch. Para ler o conteúdo, use um navegador, se você tiver como controlar um; se não tiver, peça à pessoa que cole o trecho da página. Se não der para ler de nenhum jeito, não afirme o que a página diz.

## Pesquisa de vagas (só se a pessoa quiser)

Objetivo: justificar as escolhas do roadmap com o que vagas reais pedem, sem exagero.

1. **Defina o recorte com a pessoa:** cargo (ex.: "frontend pleno"), local (cidade, país, remoto), idioma, senioridade.
2. **Busque** com a ferramenta de busca na web. Fontes possíveis: páginas de vagas públicas das empresas, agregadores públicos, relatórios públicos de mercado (ex.: pesquisas anuais de desenvolvedores). Não use dados pessoais da pessoa na busca.
3. **Registre** num arquivo `docs/roadmap-<trilha>.md`:
   - a data da busca;
   - cada vaga ou relatório usado, com link;
   - a contagem: "React aparece em 14 de 20 vagas lidas";
   - as ressalvas: tamanho da amostra, recorte geográfico, viés da fonte, que vagas mudam rápido.
4. **Use com cuidado na página.** Uma frase no `goal` de uma fase pode citar o padrão ("pedido na maioria das vagas lidas"), sempre sustentada pelo arquivo. Nunca invente porcentagem, nunca generalize uma amostra pequena para "o mercado".
5. Se a busca não sustentar uma escolha, diga isso à pessoa. Pode ser que o módulo vire opcional.

Se a ferramenta de busca não estiver disponível ou as páginas não abrirem, diga isso e siga sem afirmações de mercado.
