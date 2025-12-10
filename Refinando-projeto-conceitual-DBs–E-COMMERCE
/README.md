# Projeto Conceitual de Banco de Dados - E-COMMERCE

## 📋 Descrição do Projeto

Este projeto apresenta o **modelo conceitual de banco de dados** para um sistema de E-commerce completo, desenvolvido utilizando o **Modelo Entidade-Relacionamento Estendido (EER)**. O modelo contempla todas as funcionalidades essenciais de uma plataforma de comércio eletrônico moderna.

---

## 🎯 Objetivo

Desenvolver um esquema conceitual robusto e escalável que atenda aos requisitos de um e-commerce, incluindo:
- Gestão de clientes (pessoas físicas e jurídicas)
- Catálogo de produtos
- Processamento de pedidos
- Pagamentos múltiplos
- Controle de estoque
- Entregas e rastreamento
- Vendedores terceiros (marketplace)

---

## 🏗️ Arquitetura do Modelo

### Entidades Principais

#### 1. **CLIENTE** (Superclasse)
Representa os clientes do e-commerce.

**Atributos:**
- `id_cliente` (PK) - Identificador único
- `nome` - Nome completo
- `email` - Email (único)
- `telefone` - Telefone de contato
- `data_cadastro` - Data de registro no sistema
- `status_conta` - Status da conta (ativo, inativo, bloqueado)

**Especializações:**
- **PESSOA_FISICA**
  - `cpf` - CPF (único)
  - `data_nascimento` - Data de nascimento
  - `genero` - Gênero
  
- **PESSOA_JURIDICA**
  - `cnpj` - CNPJ (único)
  - `razao_social` - Razão social da empresa
  - `inscricao_estadual` - Inscrição estadual

**Constraint:** Disjoint, Total (todo cliente é PF ou PJ, mas não ambos)

---

#### 2. **ENDERECO**
Armazena os endereços de clientes.

**Atributos:**
- `id_endereco` (PK)
- `tipo_endereco` - Tipo (residencial, comercial, entrega, cobrança)
- `cep` - CEP
- `logradouro` - Rua/Avenida
- `numero` - Número
- `complemento` - Complemento (opcional)
- `bairro` - Bairro
- `cidade` - Cidade
- `estado` - Estado (UF)
- `pais` - País
- `principal` - Flag se é endereço principal

**Relacionamento:** 
- Um CLIENTE **possui** vários ENDERECOs (1:N)

---

#### 3. **PRODUTO**
Representa os produtos disponíveis no e-commerce.

**Atributos:**
- `id_produto` (PK)
- `nome` - Nome do produto
- `descricao` - Descrição detalhada
- `preco` - Preço unitário
- `marca` - Marca do produto
- `modelo` - Modelo
- `peso` - Peso (para cálculo de frete)
- `dimensoes` - Dimensões (comprimento x largura x altura)
- `status` - Status (ativo, inativo, descontinuado)
- `data_cadastro` - Data de cadastro
- `avaliacao_media` - Avaliação média (derivado)

---

#### 4. **CATEGORIA**
Organiza os produtos em categorias hierárquicas.

**Atributos:**
- `id_categoria` (PK)
- `nome` - Nome da categoria
- `descricao` - Descrição
- `id_categoria_pai` (FK) - Categoria pai (auto-relacionamento)

**Relacionamento:**
- Um PRODUTO **pertence a** uma ou mais CATEGORIAs (N:M)
- Uma CATEGORIA pode ter sub-categorias (auto-relacionamento 1:N)

---

#### 5. **ESTOQUE**
Controla a disponibilidade de produtos.

**Atributos:**
- `id_estoque` (PK)
- `id_produto` (FK)
- `id_local` (FK)
- `quantidade` - Quantidade disponível
- `quantidade_reservada` - Quantidade reservada em pedidos
- `quantidade_minima` - Estoque mínimo
- `ultima_atualizacao` - Data/hora da última atualização

---

#### 6. **LOCAL_ESTOQUE**
Representa os centros de distribuição/armazéns.

**Atributos:**
- `id_local` (PK)
- `nome` - Nome do local
- `tipo` - Tipo (CD, loja física, parceiro)
- `endereco_completo` - Endereço (atributo composto)
- `capacidade` - Capacidade máxima
- `responsavel` - Nome do responsável

---

#### 7. **PEDIDO**
Registra os pedidos realizados pelos clientes.

**Atributos:**
- `id_pedido` (PK)
- `id_cliente` (FK)
- `data_pedido` - Data/hora do pedido
- `status_pedido` - Status (aguardando pagamento, pago, em separação, enviado, entregue, cancelado)
- `valor_produtos` - Valor total dos produtos
- `valor_frete` - Valor do frete
- `valor_desconto` - Valor de desconto aplicado
- `valor_total` - Valor total do pedido (derivado)
- `observacoes` - Observações do cliente

**Relacionamento:**
- Um CLIENTE **realiza** vários PEDIDOs (1:N)

---

#### 8. **ITEM_PEDIDO**
Relaciona produtos aos pedidos (entidade associativa).

**Atributos:**
- `id_item` (PK)
- `id_pedido` (FK)
- `id_produto` (FK)
- `id_vendedor` (FK)
- `quantidade` - Quantidade do produto
- `preco_unitario` - Preço no momento da compra
- `desconto` - Desconto aplicado ao item
- `subtotal` - Subtotal do item (derivado)
- `status_item` - Status do item

**Relacionamento:**
- PEDIDO **contém** vários ITEM_PEDIDOs (1:N)
- Cada ITEM_PEDIDO referencia um PRODUTO (N:1)

---

#### 9. **VENDEDOR_TERCEIRO**
Representa vendedores terceiros (modelo marketplace).

**Atributos:**
- `id_vendedor` (PK)
- `razao_social` - Razão social
- `nome_fantasia` - Nome fantasia
- `cnpj` - CNPJ (único)
- `email` - Email
- `telefone` - Telefone
- `taxa_comissao` - Taxa de comissão (%)
- `avaliacao` - Avaliação do vendedor
- `data_cadastro` - Data de cadastro
- `status` - Status (ativo, suspenso, inativo)

**Relacionamento:**
- Um VENDEDOR_TERCEIRO **oferece** vários PRODUTOs (1:N)
- Um PRODUTO pode ser vendido por vários VENDEDORES (N:M através de ITEM_PEDIDO)

---

#### 10. **PAGAMENTO** (Superclasse)
Registra os pagamentos dos pedidos.

**Atributos:**
- `id_pagamento` (PK)
- `id_pedido` (FK)
- `valor_pago` - Valor pago
- `data_pagamento` - Data/hora do pagamento
- `status_pagamento` - Status (pendente, aprovado, recusado, estornado)

**Especializações:**
- **CARTAO_CREDITO**
  - `numero_cartao` - Número do cartão (criptografado)
  - `nome_titular` - Nome no cartão
  - `data_validade` - Data de validade
  - `bandeira` - Bandeira do cartão
  - `parcelas` - Número de parcelas
  
- **BOLETO**
  - `codigo_barras` - Código de barras
  - `linha_digitavel` - Linha digitável
  - `data_vencimento` - Data de vencimento
  
- **PIX**
  - `chave_pix` - Chave PIX utilizada
  - `txid` - ID da transação
  - `qr_code` - Código QR

**Constraint:** Overlapping, Partial (um pedido pode ter múltiplas formas de pagamento)

---

#### 11. **ENTREGA**
Controla as entregas dos pedidos.

**Atributos:**
- `id_entrega` (PK)
- `id_pedido` (FK)
- `id_endereco` (FK)
- `id_transportadora` (FK)
- `tipo_frete` - Tipo (PAC, SEDEX, expresso, etc.)
- `codigo_rastreio` - Código de rastreamento
- `data_postagem` - Data de postagem
- `data_previsao` - Data prevista de entrega
- `data_entrega` - Data efetiva de entrega
- `status_entrega` - Status (em preparação, postado, em trânsito, saiu para entrega, entregue, extraviado)
- `valor_frete` - Valor do frete
- `tentativas_entrega` - Número de tentativas

**Relacionamento:**
- Um PEDIDO **possui** uma ou mais ENTREGAs (1:N) - para pedidos com múltiplos vendedores

---

#### 12. **TRANSPORTADORA**
Cadastro das transportadoras parceiras.

**Atributos:**
- `id_transportadora` (PK)
- `nome` - Nome da transportadora
- `cnpj` - CNPJ
- `telefone` - Telefone
- `email` - Email
- `site_rastreio` - URL para rastreamento
- `prazo_medio` - Prazo médio de entrega (dias)
- `taxa_base` - Taxa base de frete

---

#### 13. **AVALIACAO**
Avaliações de produtos pelos clientes.

**Atributos:**
- `id_avaliacao` (PK)
- `id_produto` (FK)
- `id_cliente` (FK)
- `id_pedido` (FK)
- `nota` - Nota (1 a 5)
- `titulo` - Título da avaliação
- `comentario` - Comentário detalhado
- `data_avaliacao` - Data da avaliação
- `verificado` - Flag se é compra verificada
- `util_sim` - Contador de "útil"
- `util_nao` - Contador de "não útil"

**Relacionamento:**
- Um CLIENTE **avalia** vários PRODUTOs (N:M através de AVALIACAO)
- Uma AVALIACAO está vinculada a um PEDIDO específico

---

#### 14. **CARRINHO**
Carrinho de compras temporário do cliente.

**Atributos:**
- `id_carrinho` (PK)
- `id_cliente` (FK)
- `data_criacao` - Data de criação
- `data_ultima_atualizacao` - Última atualização
- `status` - Status (ativo, abandonado, convertido)

---

#### 15. **ITEM_CARRINHO**
Itens do carrinho (entidade associativa).

**Atributos:**
- `id_item_carrinho` (PK)
- `id_carrinho` (FK)
- `id_produto` (FK)
- `quantidade` - Quantidade
- `data_adicao` - Data que foi adicionado

---

#### 16. **CUPOM_DESCONTO**
Cupons promocionais.

**Atributos:**
- `id_cupom` (PK)
- `codigo` - Código do cupom (único)
- `descricao` - Descrição
- `tipo_desconto` - Tipo (percentual, valor fixo)
- `valor_desconto` - Valor ou percentual
- `valor_minimo` - Valor mínimo de pedido
- `data_inicio` - Data de início da validade
- `data_fim` - Data de fim da validade
- `quantidade_disponivel` - Quantidade de usos disponíveis
- `quantidade_usada` - Quantidade já utilizada
- `ativo` - Status do cupom

**Relacionamento:**
- Um PEDIDO pode usar um ou mais CUPOMs (N:M)

---

#### 17. **HISTORICO_PRECO**
Histórico de alterações de preço dos produtos.

**Atributos:**
- `id_historico` (PK)
- `id_produto` (FK)
- `preco_anterior` - Preço anterior
- `preco_novo` - Novo preço
- `data_alteracao` - Data da alteração
- `motivo` - Motivo da alteração
- `usuario_alteracao` - Usuário que fez a alteração

---

## 🔗 Relacionamentos Principais

### Relacionamentos Binários

1. **CLIENTE possui ENDERECO** (1:N)
   - Um cliente pode ter vários endereços
   - Cada endereço pertence a um único cliente

2. **CLIENTE realiza PEDIDO** (1:N)
   - Um cliente pode realizar vários pedidos
   - Cada pedido pertence a um único cliente

3. **PEDIDO contém ITEM_PEDIDO** (1:N)
   - Um pedido contém vários itens
   - Cada item pertence a um único pedido

4. **PRODUTO referenciado em ITEM_PEDIDO** (1:N)
   - Um produto pode estar em vários itens de pedido
   - Cada item de pedido referencia um produto

5. **VENDEDOR_TERCEIRO vende PRODUTO** (1:N)
   - Um vendedor pode vender vários produtos
   - Cada produto pode ter um vendedor principal

6. **PEDIDO gera PAGAMENTO** (1:N)
   - Um pedido pode ter múltiplos pagamentos
   - Cada pagamento pertence a um pedido

7. **PEDIDO possui ENTREGA** (1:N)
   - Um pedido pode ter múltiplas entregas (marketplace)
   - Cada entrega pertence a um pedido

8. **TRANSPORTADORA realiza ENTREGA** (1:N)
   - Uma transportadora realiza várias entregas
   - Cada entrega é feita por uma transportadora

9. **CLIENTE possui CARRINHO** (1:1)
   - Cada cliente tem um carrinho ativo
   - Cada carrinho pertence a um cliente

10. **PRODUTO tem ESTOQUE** (1:N)
    - Um produto pode ter estoque em múltiplos locais
    - Cada registro de estoque pertence a um produto

### Relacionamentos Ternários

1. **CLIENTE - PRODUTO - AVALIACAO**
   - Um cliente avalia um produto em um pedido específico
   - Garante que só quem comprou pode avaliar

### Auto-Relacionamentos

1. **CATEGORIA** (hierárquico)
   - Uma categoria pode ter subcategorias
   - Permite organização hierárquica do catálogo

### Relacionamentos N:M

1. **PRODUTO pertence a CATEGORIA** (N:M)
   - Um produto pode estar em várias categorias
   - Uma categoria contém vários produtos

2. **PEDIDO usa CUPOM_DESCONTO** (N:M)
   - Um pedido pode usar múltiplos cupons
   - Um cupom pode ser usado em vários pedidos

---

## 📊 Cardinalidades Resumidas

| Relacionamento | Cardinalidade | Participação |
|----------------|---------------|--------------|
| CLIENTE - ENDERECO | 1:N | Parcial/Total |
| CLIENTE - PEDIDO | 1:N | Parcial/Parcial |
| PEDIDO - ITEM_PEDIDO | 1:N | Total/Total |
| PRODUTO - ITEM_PEDIDO | 1:N | Parcial/Total |
| PEDIDO - PAGAMENTO | 1:N | Total/Total |
| PEDIDO - ENTREGA | 1:N | Total/Total |
| PRODUTO - CATEGORIA | N:M | Total/Total |
| CLIENTE - AVALIACAO | 1:N | Parcial/Parcial |
| PRODUTO - AVALIACAO | 1:N | Parcial/Parcial |
| PEDIDO - CUPOM | N:M | Parcial/Parcial |

---

## 🎨 Especializações e Generalizações

### 1. Hierarquia de CLIENTE
```
CLIENTE (superclasse)
├── PESSOA_FISICA
└── PESSOA_JURIDICA
```
- **Tipo:** Disjoint (exclusiva)
- **Completude:** Total (todo cliente é PF ou PJ)
- **Constraint:** Attribute-defined (tipo_cliente)

### 2. Hierarquia de PAGAMENTO
```
PAGAMENTO (superclasse)
├── CARTAO_CREDITO
├── BOLETO
└── PIX
```
- **Tipo:** Overlapping (pode usar múltiplos)
- **Completude:** Partial (pode haver outros métodos futuros)
- **Constraint:** User-defined (cliente escolhe)

---

## 🔑 Atributos Chave

### Chaves Primárias (PK)
- Todas as entidades possuem um ID único como chave primária
- Formato: `id_nome_entidade`

### Chaves Candidatas
- **CLIENTE:** email, cpf (PF), cnpj (PJ)
- **PRODUTO:** combinação (nome + marca + modelo)
- **CUPOM_DESCONTO:** codigo
- **ENTREGA:** codigo_rastreio

### Chaves Estrangeiras (FK)
- Utilizadas em todos os relacionamentos
- Garantem integridade referencial
- Exemplo: `id_cliente` em PEDIDO referencia CLIENTE(id_cliente)

---

## 📐 Constraints e Regras de Negócio

### Constraints de Integridade

1. **Integridade de Entidade**
   - Todas as chaves primárias são NOT NULL e UNIQUE
   - Não podem existir duplicatas

2. **Integridade Referencial**
   - Todas as FKs devem referenciar PKs existentes
   - Cascata de deleção configurada conforme necessidade

3. **Integridade de Domínio**
   - `status_pedido`: enum (aguardando, pago, enviado, entregue, cancelado)
   - `nota` da avaliação: entre 1 e 5
   - `quantidade`: maior que 0
   - `preco`: maior ou igual a 0

### Regras de Negócio

1. **Pedidos:**
   - Um pedido só pode ser criado se houver estoque disponível
   - Valor total = (valor_produtos + valor_frete) - valor_desconto
   - Status deve seguir fluxo: aguardando → pago → em separação → enviado → entregue

2. **Pagamentos:**
   - Um pedido deve ter pelo menos um pagamento aprovado
   - Soma dos pagamentos deve ser igual ao valor total do pedido
   - Boletos têm prazo de vencimento de 3 dias após geração

3. **Estoque:**
   - Quantidade disponível = quantidade - quantidade_reservada
   - Alerta quando quantidade < quantidade_minima
   - Reserva automática ao criar pedido, liberação ao cancelar

4. **Avaliações:**
   - Cliente só pode avaliar produtos que comprou
   - Uma avaliação por produto por pedido
   - Verificação: compra_verificada = TRUE se vinculado a pedido

5. **Cupons:**
   - Validade verificada pela data (data_inicio ≤ hoje ≤ data_fim)
   - Verificar quantidade disponível > 0
   - Valor mínimo do pedido deve ser respeitado

6. **Endereços:**
   - Apenas um endereço pode ser principal por cliente
   - Endereço de entrega deve estar vinculado ao cliente do pedido

7. **Carrinho:**
   - Carrinhos abandonados por mais de 30 dias são limpos
   - Ao criar pedido, carrinho é convertido e limpo

---

## 🗂️ Atributos Especiais

### Atributos Compostos
- **endereco_completo** em LOCAL_ESTOQUE:
  - logradouro
  - numero
  - complemento
  - bairro
  - cidade
  - estado
  - cep

- **dimensoes** em PRODUTO:
  - comprimento
  - largura
  - altura

### Atributos Multivalorados
- **telefones** em CLIENTE (pode ter múltiplos telefones)
- **emails_alternativos** em VENDEDOR_TERCEIRO

### Atributos Derivados
- `valor_total` em PEDIDO (calculado)
- `subtotal` em ITEM_PEDIDO (quantidade × preco_unitario - desconto)
- `avaliacao_media` em PRODUTO (média das notas)
- `quantidade_disponivel` em ESTOQUE (quantidade - quantidade_reservada)

---

## 🔄 Diagramas Conceituais

### Diagrama Principal (Visão Geral)

```
                    ┌──────────────┐
                    │   CLIENTE    │ (Superclasse)
                    └──────┬───────┘
                    ┌──────┴───────┐
          ┌─────────┴──────┐  ┌────┴──────────┐
          │ PESSOA_FISICA  │  │PESSOA_JURIDICA│
          └────────────────┘  └───────────────┘
                    │
        ┌───────────┼───────────┬─────────────┐
        │           │           │             │
        ▼           ▼           ▼             ▼
   ┌─────────┐ ┌────────┐ ┌─────────┐  ┌──────────┐
   │ENDERECO │ │ PEDIDO │ │CARRINHO │  │AVALIACAO │
   └─────────┘ └───┬────┘ └────┬────┘  └─────┬────┘
                   │           │              │
        ┌──────────┼───────┬───┴───┐         │
        │          │       │       │         │
        ▼          ▼       ▼       ▼         ▼
   ┌─────────┐ ┌────────┐ ┌────────┐   ┌─────────┐
   │PAGAMENTO│ │ENTREGA │ │  ITEM  │   │ PRODUTO │
   └────┬────┘ └───┬────┘ │CARRINHO│   └────┬────┘
        │          │       └────────┘        │
   ┌────┴─────┐   │                  ┌───────┴────────┬──────────┐
   │          │    │                  │                │          │
┌──┴──┐  ┌───┴┐ ┌─┴─┐         ┌──────┴─────┐   ┌─────┴────┐ ┌──┴──────┐
│CARTÃO│ │PIX │ │TRANS│        │ITEM_PEDIDO │   │CATEGORIA │ │ ESTOQUE │
│CREDITO│ └────┘ │PORTA│       └──────┬─────┘   └──────────┘ └────┬────┘
└──────┘         │DORA │              │                           │
                 └─────┘              │                           │
┌──────┐                        ┌─────┴────────┐          ┌──────┴──────┐
│BOLETO│                        │   VENDEDOR   │          │LOCAL_ESTOQUE│
└──────┘                        │   TERCEIRO   │          └─────────────┘
                                └──────────────┘
```

---

## 🚀 Implementação

### Ferramentas Recomendadas

1. **MySQL Workbench** - Modelagem visual e geração de scripts
2. **DBDesigner** - Ferramenta online colaborativa
3. **Draw.io / Lucidchart** - Diagramas conceituais
4. **ERDPlus** - Ferramenta acadêmica para EER

### Conversão para Modelo Lógico

Ao converter este modelo conceitual para o modelo lógico relacional:

1. **Entidades → Tabelas**
   - Cada entidade se torna uma tabela
   - Atributos se tornam colunas

2. **Relacionamentos 1:N**
   - FK na entidade do lado N

3. **Relacionamentos N:M**
   - Criar tabela associativa
   - Exemplo: PRODUTO_CATEGORIA(id_produto, id_categoria)

4. **Especializações**
   - Opção 1: Uma tabela por hierarquia (com discriminador)
   - Opção 2: Uma tabela por subclasse
   - Opção 3: Uma tabela por classe concreta

5. **Atributos Compostos**
   - Dividir em colunas individuais

6. **Atributos Multivalorados**
   - Criar tabela separada
   - Exemplo: CLIENTE_TELEFONE(id_cliente, telefone)

---

## 📈 Otimizações Futuras

### Índices Sugeridos
- Índices em todas as FKs
- Índice em `email` (CLIENTE)
- Índice em `cpf` e `cnpj`
- Índice composto em (id_produto, data_pedido) para relatórios
- Índice em `codigo_rastreio` (ENTREGA)
- Índice em `status_pedido` para filtros

### Particionamento
- Tabela PEDIDO por data (particionamento por mês/ano)
- Tabela HISTORICO_PRECO por data
- Tabela AVALIACAO por produto

### Desnormalização Estratégica
- Cache de `avaliacao_media` em PRODUTO
- Cache de contadores (quantidade_avaliacoes, quantidade_vendas)
- Snapshot de dados do produto em ITEM_PEDIDO (preservar histórico)

---

## 📝 Notas de Implementação

### Triggers Necessários

1. **Atualização de Estoque**
   - Trigger AFTER INSERT em ITEM_PEDIDO para reservar estoque
   - Trigger AFTER UPDATE em PEDIDO (cancelamento) para liberar estoque

2. **Cálculo de Valores**
   - Trigger BEFORE INSERT/UPDATE em ITEM_PEDIDO para calcular subtotal
   - Trigger AFTER INSERT/UPDATE em ITEM_PEDIDO para atualizar valor do pedido

3. **Avaliação Média**
   - Trigger AFTER INSERT/UPDATE/DELETE em AVALIACAO para recalcular média

4. **Endereço Principal**
   - Trigger para garantir apenas um endereço principal por cliente

5. **Auditoria**
   - Trigger para registrar alterações em HISTORICO_PRECO

### Views Úteis

1. **vw_produtos_disponiveis** - Produtos com estoque > 0
2. **vw_pedidos_pendentes** - Pedidos aguardando processamento
3. **vw_produtos_mais_vendidos** - Ranking de produtos
4. **vw_clientes_vip** - Clientes com maior volume de compras
5. **vw_vendedores_performance** - Performance dos vendedores terceiros

### Procedures Recomendadas

1. **sp_criar_pedido** - Criação completa de pedido com validações
2. **sp_processar_pagamento** - Processamento de pagamento
3. **sp_calcular_frete** - Cálculo de frete baseado em regras
4. **sp_aplicar_cupom** - Validação e aplicação de cupom
5. **sp_cancelar_pedido** - Cancelamento com regras de negócio

---

## 🔒 Segurança e Privacidade

### Dados Sensíveis (LGPD/GDPR)

**Dados a serem criptografados:**
- Número de cartão de crédito
- CVV (nunca armazenar)
- Senhas (hash + salt)
- Dados bancários

**Dados com retenção limitada:**
- Dados de pagamento (manter apenas últimos 4 dígitos do cartão)
- Logs de acesso (90 dias)
- Carrinhos abandonados (30 dias)

**Anonimização:**
- Após período de retenção, anonimizar dados pessoais
- Manter dados agregados para analytics

---

## 📚 Referências e Padrões

- **Normalização:** Modelo em 3FN (Terceira Forma Normal)
- **Nomenclatura:** snake_case para atributos, PascalCase para entidades
- **Padrão de Chaves:** Sempre `id_nome_entidade`
- **Convenções:** ISO 8601 para datas, UTF-8 para encoding

---

## 🎓 Conceitos Aplicados

✅ Modelo Entidade-Relacionamento Estendido (EER)  
✅ Generalização/Especialização (herança)  
✅ Relacionamentos binários, ternários e auto-relacionamentos  
✅ Entidades fortes e fracas  
✅ Atributos simples, compostos, multivalorados e derivados  
✅ Cardinalidades e participações  
✅ Constraints de integridade  
✅ Regras de negócio complexas  

---

## 👨‍💻 Autor

**Modelo Conceitual EER - E-commerce**  
Versão: 1.0  
Data: Dezembro 2025

---

## 📄 Licença

Este modelo conceitual é disponibilizado para fins educacionais e pode ser adaptado conforme necessidade do projeto.

---

## 🔄 Histórico de Versões

| Versão | Data | Descrição |
|--------|------|-----------|
| 1.0 | 10/12/2025 | Versão inicial completa do modelo conceitual |

---

## 📞 Próximos Passos

1. ✅ Validar modelo com stakeholders
2. ⏳ Criar diagrama EER visual usando ferramenta de modelagem
3. ⏳ Converter para modelo lógico relacional
4. ⏳ Normalizar tabelas (verificação de formas normais)
5. ⏳ Gerar script DDL (CREATE TABLE)
6. ⏳ Implementar constraints e triggers
7. ⏳ Popular banco com dados de teste
8. ⏳ Criar APIs de acesso aos dados

---

> **💡 Dica:** Este modelo é um ponto de partida robusto. Adapte-o conforme as necessidades específicas do seu negócio, sempre mantendo os princípios de modelagem e as boas práticas de banco de dados.
