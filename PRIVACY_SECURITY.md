# MUSA Site — privacidade e dados de pesquisa

Este repositório publica a apresentação institucional do projeto de pesquisa MUSA. A pesquisa e a propriedade do projeto pertencem à ArteCeb e aos seus idealizadores; a contribuição de software deve continuar atribuída corretamente.

## Proteção de participantes
- Não adicione ao site público respostas brutas de questionários, transcrições integrais de entrevistas, contatos, nomes, e-mails, escolas, locais específicos ou combinações de detalhes que permitam identificar participantes.
- Se resultados forem publicados, use agregação, anonimização efetiva e revisão dos responsáveis pela pesquisa antes do deploy.
- Consentimento para participação na pesquisa não significa automaticamente consentimento para publicação irrestrita na internet.
- Não adicione pixels analíticos, rastreadores ou formulários que enviem dados sensíveis a terceiros sem aprovação documentada e aviso claro.

## Controles técnicos
- CSP no Vercel permite scripts e estilos da própria origem e bloqueia objetos, frames e formulários externos.
- Headers de nosniff, frame denial, referrer policy e permissions policy são enviados no deploy.
- .gitignore exclui segredos e diretórios destinados a dados brutos/exports.
- scripts/check-static-security.mjs valida as diretivas da CSP e impede inline scripts/event handlers no HTML de entrada.

## Limites
Esta checagem é estática; não confirma a configuração do domínio, a presença de dados sensíveis em conteúdo já versionado ou a adequação ética/legal do estudo. A revisão do responsável pela pesquisa é obrigatória antes de publicar novos dados.
