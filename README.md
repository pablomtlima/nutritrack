# NutriTrack 0.1.0

Aplicativo PWA instalável para controle alimentar e evolução corporal. A versão inicial armazena os dados no próprio navegador/aparelho, usando `localStorage`. Não há conta, servidor ou sincronização.

## Recursos incluídos
- Vários perfis independentes no mesmo aparelho.
- Diário alimentar por data e refeição.
- Cálculo de calorias, proteínas, carboidratos e gorduras por quantidade em gramas.
- Base inicial de alimentos de referência e cadastro de alimentos personalizados.
- Metas individuais de calorias e macronutrientes.
- Histórico de peso e medidas corporais.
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
- A base nutricional incluída é pequena e de referência aproximada, não é uma importação integral oficial da TACO/TBCA. Confira rótulos e fontes oficiais.
- Estimativas de gasto energético e IMC são orientativas e não constituem diagnóstico nem prescrição nutricional.
- A versão atual não inclui leitor de código de barras, fotos, gráficos avançados nem sincronização.

## Estrutura
- `index.html`: telas e formulários
- `styles.css`: interface responsiva
- `app.js`: lógica, cálculos e persistência local
- `manifest.webmanifest`: metadados PWA
- `sw.js`: cache offline
- `icons/`: ícones

## Próximas melhorias recomendadas
1. Migrar armazenamento para IndexedDB (mais adequado para grandes históricos e fotos).
2. Importar e versionar uma base nutricional pública completa, respeitando licença e atribuição.
3. Adicionar gráficos históricos de peso e composição.
4. Criar receitas e refeições salvas.
5. Empacotar como APK usando Capacitor ou Trusted Web Activity.
