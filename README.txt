BORA LI VIAGENS — PROJETO INICIAL

COMO ABRIR
1. Extraia a pasta "bora-li-viagens".
2. Abra a pasta no VS Code.
3. Abra o index.html com Live Server (recomendado) ou no navegador.
4. Navegue pelos links para testar as páginas.

ESTRUTURA
- index.html: página inicial.
- pages/destinos.html: catálogo de destinos.
- pages/pacote.html: página dinâmica de cada pacote.
- pages/contratacao.html: fluxo demonstrativo em três etapas.
- css/: estilos gerais, responsivos e do checkout.
- js/packages.js: conteúdo dos pacotes demonstrativos.
- js/main.js: menu, catálogo e página de pacote.
- js/checkout.js: etapas e montagem da mensagem de solicitação.

ANTES DE PUBLICAR
- Substitua textos, imagens, destinos, preços, duração e serviços por informações confirmadas pela agência.
- Atualize o número de WhatsApp em js/checkout.js (variável whatsappNumber), usando apenas números com código do país e DDD.
- Configure a chave PIX e o QR Code somente depois de confirmar os dados do recebedor. Não publique chave bancária fictícia.
- O formulário atual não salva pedidos em banco de dados e não recebe arquivos de comprovante. O passo de pagamento é apenas ilustrativo e não deve ser usado para cobrar clientes.
- Para receber e armazenar pedidos/comprovantes com segurança, será necessária uma integração de backend (por exemplo, Supabase/Firebase) e regras de acesso adequadas.
- Adicione política de privacidade e informações legais/contratuais antes de coletar dados reais.
- As fotos externas usam URLs do Unsplash como imagens temporárias; substitua por fotos autorizadas dos destinos/viagens.

IDENTIDADE VISUAL
A paleta e a tipografia atuais são uma proposta inicial editorial em verde, areia e terracota. Ajustaremos quando tivermos referências visuais suficientes do Instagram da Bora Li.

IDENTIDADE VISUAL — VERSÃO 2
O logo do cabeçalho está em assets/logo/logo-borali-header.png. A nova imagem enviada foi salva em assets/logo/logo-borali-footer.png e aplicada aos rodapés. A paleta foi atualizada para preto, branco e dourado. Ícones de interface usam Lucide em traço fino, sem emojis. A direção visual é minimalista/editorial, inspirada em princípios de simplicidade e hierarquia visual da Apple, sem reproduzir sua interface.
