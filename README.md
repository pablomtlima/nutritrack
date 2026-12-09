# NutriTrack 0.3.2

Aplicativo PWA instalável para controle alimentar e evolução corporal. A versão armazena os dados no próprio navegador/aparelho, usando `localStorage`. Não há conta, servidor ou sincronização.

## Recursos incluídos
- Vários perfis independentes no mesmo aparelho.
- Diário alimentar por data e refeição, com repetição de registro individual, edição e exclusão de registros.
- Cálculo de calorias, proteínas, carboidratos e gorduras por quantidade em gramas.
- Base inicial de alimentos de referência e cadastro de alimentos personalizados.
- Base TACO completa (597 alimentos, 4ª edição, NEPA/UNICAMP, 2011) em `foods-taco.json`, carregada localmente e disponível offline; valores ausentes na fonte aparecem como “—” e não entram nos totais. A tela Alimentos reúne 627 alimentos (30 da base inicial + 597 da TACO), com busca sem acento, filtros por fonte (Todos, TACO, Base inicial, Meus alimentos) e favoritos.
- Temas claro, escuro e automático (segue o sistema), com a preferência salva no aparelho; contraste conforme WCAG AA e alvos de toque de pelo menos 48 px.
- Dashboard com saudação, anel de progresso de calorias mais compacto, tipografia reduzida, macronutrientes em cards coloridos (verde/âmbar/violeta) com consumido/meta, e resumo de evolução do peso abaixo dos macros.
- Registro rápido com opção “Salvar e adicionar outro” para lançar vários alimentos em sequência sem fechar o diálogo.
- Modal de registro compacto com foto do alimento selecionado (quando há correspondência) e grade de porções rápidas de 50/100/150/200 g.
- Fotografias locais (10 imagens em `images/`, sem URL externa) nos cards do diário, nos resultados da tela Alimentos e no modal; alimentos sem foto correspondente mantêm o layout de texto.
- Ícones Lucide oficiais (14 + 2) embutidos inline, sem CDN nem biblioteca externa; cabeçalho com a maçã verde oficial (`icons/icon-192.png`).
- Evolução com peso atual e meta lado a lado e percentual de progresso até a meta, além de IMC, gráfico e histórico.
- Metas individuais de calorias e macronutrientes.
- Histórico de peso e medidas corporais, com gráfico de evolução do peso e linha de meta.
- Estimativa orientativa de metabolismo basal e gasto energético diário.
- Backup e restauração em JSON.
- PWA com cache offline e ícones.

## Como testar no computador
O PWA precisa ser servido por HTTP/HTTPS (não abra `index.html` diretamente para testar instalação/offline). Na pasta do projeto, execute:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000` no navegador.

## Como instalar no Android
1. Publique os arquivos em um endereço HTTPS (por exemplo, hospedagem estática).
2. Abra o endereço no Chrome do Android.
3. Menu ⋮ > **Instalar app** ou **Adicionar à tela inicial**.
4. Para manter os dados, use sempre o mesmo navegador e origem. Limpar dados do site pode apagar os registros.

## Privacidade e limites
- Os registros ficam no armazenamento do navegador deste aparelho. Não existe sincronização entre celulares.
- O backup JSON é importante: exporte regularmente e guarde uma cópia fora do aparelho.
- A base nutricional inclui a TACO 4ª edição (NEPA/UNICAMP, 2011) na íntegra, conferida com o Excel oficial; a TBCA (USP) não foi importada por não oferecer download ou API pública — só consulta web. Confira rótulos e fontes oficiais.
- Estimativas de gasto energético e IMC são orientativas e não constituem diagnóstico nem prescrição nutricional.
- A versão atual não inclui leitor de código de barras nem sincronização. Também não inclui repetir uma refeição inteira de uma só vez nem editar/excluir alimentos personalizados cadastrados.

## Estrutura
- `index.html`: telas e formulários
- `styles.css`: interface responsiva
- `app.js`: lógica, cálculos e persistência local
- `foods-taco.json`: base TACO (597 alimentos, valores por 100 g, fonte NEPA/UNICAMP)
- `manifest.webmanifest`: metadados PWA
- `sw.js`: cache offline
- `icons/`: ícones (maçã verde oficial)
- `images/`: dez fotografias locais em JPG, incluídas no precache offline

## Próximas melhorias recomendadas
1. Migrar armazenamento para IndexedDB (mais adequado para grandes históricos e fotos).
2. Repetir uma refeição inteira de uma só vez e permitir editar/excluir alimentos personalizados.
3. Adicionar gráficos de composição corporal e histórico de medidas.
4. Criar receitas e refeições salvas.
5. Empacotar como APK usando Capacitor ou Trusted Web Activity.
