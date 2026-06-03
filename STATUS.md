# STATUS — Tigrão Pro Demo

## Alvo
- **Nome:** Tigrão Pro - Demo Sistema Imobiliário
- **Domínio:** N/A (local demo)
- **Versão:** 1.0.0-demo

## Fase atual
- [x] Fase 0: Pré-check / escopo
- [ ] Fase 1: Recon passivo
- [ ] Fase 2: Recon ativo
- [ ] Fase 3: OWASP baseline
- [ ] Fase 4: Análise por stack
- [ ] Fase 5: Scanners
- [ ] Fase 6: Consolidação
- [ ] Fase 7: Submissão
- [ ] Fase 8: Deep dive

## Escopo
Sistema imobiliário full-stack (React + Node.js + Nginx + Docker).
10 módulos: Dashboard, CRM, Vendas, Financeiro, Contabilidade,
WhatsApp, Caixa, Funcionários, Terceirizados, Estoque.

## Próximos passos
1. Fazer deploy local com `docker compose up -d`
2. Escanear ports/rotas com nmap + gobuster
3. Executar pipeline OWASP
4. Gerar findings
