# AbidiasSite

Este repositório agora inclui um **CMS separado** para cadastrar os instrumentos do site.

## Arquivos principais

- `index.html`: página pública do site.
- `cms.html`: painel administrativo (CRUD) de instrumentos.
- `js/cms-admin.js`: lógica do CMS (salvar, editar, excluir, importar e exportar JSON).

## Fluxo recomendado

1. Abra `cms.html` para manter os instrumentos atualizados.
2. Cadastre/edite/exclua itens.
3. Clique em **Exportar JSON** para gerar `instrumentos.json`.
4. Publique esse JSON onde seu site em produção possa consumi-lo.

> Esta base é client-side (LocalStorage) e serve como CMS leve. Se quiser multiusuário com login real, o próximo passo é conectar com Supabase/Firebase/Strapi.
