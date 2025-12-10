# Diagrama Detalhado do Modelo EER - E-commerce

## Legenda de Notação

```
┌─────────────┐
│  ENTIDADE   │  = Entidade Forte
└─────────────┘

╔═════════════╗
║  ENTIDADE   ║  = Entidade Fraca
╚═════════════╝

     ◇         = Relacionamento
     
    ⬡         = Relacionamento Identificador (entidade fraca)

(1,1) ──────  = Cardinalidade e Participação

────▶         = Direção do relacionamento

     △        = Especialização (IS-A)
    / \
   /   \
```

---

## Diagrama Completo - Hierarquia de Cliente

```
                         ┌──────────────────────────────────────┐
                         │           CLIENTE                    │
                         │──────────────────────────────────────│
                         │ PK: id_cliente                       │
                         │ nome                                 │
                         │ email (UK)                           │
                         │ telefone (multivalorado)             │
                         │ data_cadastro                        │
                         │ status_conta                         │
                         └────────────┬─────────────────────────┘
                                      │
                    ┌─────────────────┴─────────────────┐
                    │     Especialização                │
                    │  (Disjoint, Total, Attribute)     │
                    △                                   △
                   / \                                 / \
                  /   \                               /   \
       ┌─────────▼─────────┐             ┌──────────▼──────────┐
       │  PESSOA_FISICA    │             │  PESSOA_JURIDICA    │
       │───────────────────│             │─────────────────────│
       │ cpf (UK)          │             │ cnpj (UK)           │
       │ data_nascimento   │             │ razao_social        │
       │ genero            │             │ inscricao_estadual  │
       └───────────────────┘             └─────────────────────┘
```

---

## Diagrama - CLIENTE e seus Relacionamentos

```
┌──────────────┐
│   CLIENTE    │
└──────┬───────┘
       │
       │ possui (1,N)
       │
       ▼
┌──────────────┐        ┌──────────────┐
│   ENDERECO   │◄──────►│LOCAL_ESTOQUE │
│──────────────│        │──────────────│
│PK: id_endereco│       │PK: id_local  │
│FK: id_cliente │       │nome          │
│tipo_endereco  │       │tipo          │
│cep            │       │capacidade    │
│logradouro     │       │endereco      │
│numero         │       │  (composto)  │
│complemento    │       └──────────────┘
│bairro         │
│cidade         │
│estado         │
│pais           │
│principal      │
└───────────────┘

       
┌──────────────┐
│   CLIENTE    │
└──────┬───────┘
       │
       │ realiza (1,N)
       │
       ▼
┌──────────────┐
│    PEDIDO    │
│──────────────│
│PK: id_pedido │
│FK: id_cliente│
│data_pedido   │
│status_pedido │
│valor_produtos│
│valor_frete   │
│valor_desconto│
│valor_total   │◄── Derivado
│observacoes   │
└──────┬───────┘
       │
       ├──────► contém (1,N) ──────► ITEM_PEDIDO
       │
       ├──────► gera (1,N) ────────► PAGAMENTO
       │
       ├──────► possui (1,N) ──────► ENTREGA
       │
       └──────► usa (N,M) ──────────► CUPOM_DESCONTO


┌──────────────┐
│   CLIENTE    │
└──────┬───────┘
       │
       │ possui (1,1)
       │
       ▼
┌──────────────┐
│   CARRINHO   │
│──────────────│
│PK: id_carrinho│
│FK: id_cliente │
│data_criacao   │
│ultima_atual.  │
│status         │
└──────┬────────┘
       │
       │ contém (1,N)
       │
       ▼
┌──────────────┐
│ITEM_CARRINHO │
│──────────────│
│PK: id_item   │
│FK: id_carrinho│
│FK: id_produto │
│quantidade     │
│data_adicao    │
└───────────────┘
```

---

## Diagrama - Hierarquia de PAGAMENTO

```
                         ┌──────────────────────────────────────┐
                         │           PAGAMENTO                  │
                         │──────────────────────────────────────│
                         │ PK: id_pagamento                     │
                         │ FK: id_pedido                        │
                         │ valor_pago                           │
                         │ data_pagamento                       │
                         │ status_pagamento                     │
                         └────────────┬─────────────────────────┘
                                      │
                    ┌─────────────────┴──────────────────┐
                    │     Especialização                 │
                    │  (Overlapping, Partial, User)      │
                    △                △                  △
                   / \              / \                / \
                  /   \            /   \              /   \
       ┌─────────▼─────┐  ┌──────▼──────┐  ┌───────▼────────┐
       │CARTAO_CREDITO │  │   BOLETO    │  │      PIX       │
       │───────────────│  │─────────────│  │────────────────│
       │numero_cartao  │  │codigo_barras│  │chave_pix       │
       │nome_titular   │  │linha_digit. │  │txid            │
       │data_validade  │  │data_vencim. │  │qr_code         │
       │bandeira       │  └─────────────┘  └────────────────┘
       │parcelas       │
       └───────────────┘
```

---

## Diagrama - Fluxo de PEDIDO e ENTREGA

```
┌──────────────┐
│    PEDIDO    │
└──────┬───────┘
       │
       │ possui (1,N)
       │
       ▼
┌──────────────────┐       (N,1) usa      ┌─────────────────┐
│     ENTREGA      │◄─────────────────────►│ TRANSPORTADORA  │
│──────────────────│                       │─────────────────│
│PK: id_entrega    │                       │PK: id_transport.│
│FK: id_pedido     │                       │nome             │
│FK: id_endereco   │                       │cnpj             │
│FK: id_transport. │                       │telefone         │
│tipo_frete        │                       │email            │
│codigo_rastreio(UK)│                      │site_rastreio    │
│data_postagem     │                       │prazo_medio      │
│data_previsao     │                       │taxa_base        │
│data_entrega      │                       └─────────────────┘
│status_entrega    │
│valor_frete       │
│tentativas_entrega│
└──────────────────┘
```

---

## Diagrama - PRODUTO e suas Relações

```
                            ┌──────────────────┐
                            │    CATEGORIA     │
                            │──────────────────│
                            │PK: id_categoria  │
                ┌──────────►│nome              │
                │           │descricao         │
                │           │FK: id_categ_pai  │◄──┐
                │           └────────┬─────────┘   │
                │                    │              │
                │            possui  │ subcategoria │
                │          (1,N)     │ (1,N)        │
                │                    └──────────────┘
                │
                │ pertence a (N,M)
                │
┌───────────────▼──────────┐
│       PRODUTO            │
│──────────────────────────│
│PK: id_produto            │
│FK: id_vendedor (opcional)│
│nome                      │
│descricao                 │
│preco                     │
│marca                     │
│modelo                    │
│peso                      │
│dimensoes (composto)      │◄── comprimento, largura, altura
│status                    │
│data_cadastro             │
│avaliacao_media           │◄── Derivado
└──────┬──────────┬────────┘
       │          │
       │          │ possui (1,N)
       │          │
       │          ▼
       │   ┌──────────────┐       localizado em (N,1)    ┌──────────────┐
       │   │   ESTOQUE    │◄──────────────────────────────│LOCAL_ESTOQUE │
       │   │──────────────│                               └──────────────┘
       │   │PK: id_estoque│
       │   │FK: id_produto│
       │   │FK: id_local  │
       │   │quantidade    │
       │   │qtd_reservada │
       │   │qtd_minima    │
       │   │ultima_atual. │
       │   └──────────────┘
       │
       │ está em (1,N)
       │
       ▼
┌──────────────┐
│ ITEM_PEDIDO  │
│──────────────│
│PK: id_item   │
│FK: id_pedido │
│FK: id_produto│
│FK: id_vendedor│
│quantidade    │
│preco_unitario│
│desconto      │
│subtotal      │◄── Derivado
│status_item   │
└──────────────┘


┌──────────────┐       realiza (N,1)      ┌──────────────┐
│   PRODUTO    │◄─────────────────────────│   VENDEDOR   │
└──────┬───────┘                          │   TERCEIRO   │
       │                                  │──────────────│
       │ recebe (1,N)                     │PK: id_vendedor│
       │                                  │razao_social  │
       ▼                                  │nome_fantasia │
┌──────────────┐                          │cnpj (UK)     │
│  AVALIACAO   │                          │email         │
│──────────────│                          │telefone      │
│PK: id_aval.  │                          │taxa_comissao │
│FK: id_produto│                          │avaliacao     │
│FK: id_cliente│                          │data_cadastro │
│FK: id_pedido │                          │status        │
│nota (1-5)    │                          └──────────────┘
│titulo        │
│comentario    │
│data_avaliacao│
│verificado    │
│util_sim      │
│util_nao      │
└──────────────┘
```

---

## Diagrama - Relacionamento Ternário (AVALIACAO)

```
         ┌──────────────┐
         │   CLIENTE    │
         └──────┬───────┘
                │
                │ (1,N)
                │
         ┌──────▼────────┐
         │               │
         │   AVALIACAO   │◄────────────────┐
         │               │                 │
         └──────┬────────┘                 │
                │                          │
                │ (N,1)                    │ (N,1)
                │                          │
         ┌──────▼───────┐          ┌──────┴────────┐
         │   PRODUTO    │          │    PEDIDO     │
         └──────────────┘          └───────────────┘
         
Restrição: Cliente só pode avaliar Produto se o comprou (via Pedido)
```

---

## Diagrama - CUPOM_DESCONTO

```
┌──────────────────┐
│  CUPOM_DESCONTO  │
│──────────────────│
│PK: id_cupom      │
│codigo (UK)       │
│descricao         │
│tipo_desconto     │
│valor_desconto    │
│valor_minimo      │
│data_inicio       │
│data_fim          │
│qtd_disponivel    │
│qtd_usada         │
│ativo             │
└────────┬─────────┘
         │
         │ usado em (N,M)
         │
         ▼
┌────────────────┐
│PEDIDO_CUPOM    │ (Tabela Associativa)
│────────────────│
│PK,FK: id_pedido│
│PK,FK: id_cupom │
│data_aplicacao  │
│valor_desconto  │
└────────────────┘
         │
         │
         ▼
┌────────────────┐
│     PEDIDO     │
└────────────────┘
```

---

## Diagrama - HISTORICO_PRECO

```
┌──────────────────┐
│     PRODUTO      │
└────────┬─────────┘
         │
         │ possui (1,N)
         │
         ▼
┌──────────────────┐
│HISTORICO_PRECO   │
│──────────────────│
│PK: id_historico  │
│FK: id_produto    │
│preco_anterior    │
│preco_novo        │
│data_alteracao    │
│motivo            │
│usuario_alteracao │
└──────────────────┘
```

---

## Diagrama - Auto-Relacionamento CATEGORIA

```
                    ┌──────────────────┐
         ┌─────────►│    CATEGORIA     │◄──────────┐
         │          │──────────────────│           │
         │          │PK: id_categoria  │           │
         │          │nome              │           │
         │          │descricao         │           │
         │          │FK: id_categ_pai  │───────────┘
         │          └──────────────────┘
         │                    │
         │                    │ possui
         │                    │ subcategorias
         │                    │ (1,N)
         │                    │
         └────────────────────┘

Exemplo de Hierarquia:
Eletrônicos (pai)
  ├── Celulares (filho)
  │     ├── Smartphones (neto)
  │     └── Tablets (neto)
  └── Computadores (filho)
        ├── Notebooks (neto)
        └── Desktops (neto)
```

---

## Matriz de Relacionamentos

| Entidade 1 | Cardinalidade | Entidade 2 | Tipo | Descrição |
|------------|---------------|------------|------|-----------|
| CLIENTE | 1:N | ENDERECO | Forte | Cliente possui endereços |
| CLIENTE | 1:N | PEDIDO | Forte | Cliente realiza pedidos |
| CLIENTE | 1:1 | CARRINHO | Forte | Cliente tem carrinho |
| CLIENTE | 1:N | AVALIACAO | Ternário | Cliente avalia produtos |
| PEDIDO | 1:N | ITEM_PEDIDO | Forte | Pedido contém itens |
| PEDIDO | 1:N | PAGAMENTO | Forte | Pedido gera pagamentos |
| PEDIDO | 1:N | ENTREGA | Forte | Pedido possui entregas |
| PEDIDO | N:M | CUPOM_DESCONTO | Forte | Pedido usa cupons |
| PRODUTO | 1:N | ITEM_PEDIDO | Forte | Produto em itens |
| PRODUTO | N:M | CATEGORIA | Forte | Produto pertence a categorias |
| PRODUTO | 1:N | ESTOQUE | Forte | Produto tem estoque |
| PRODUTO | 1:N | AVALIACAO | Ternário | Produto recebe avaliações |
| PRODUTO | 1:N | HISTORICO_PRECO | Forte | Produto tem histórico |
| PRODUTO | N:1 | VENDEDOR_TERCEIRO | Forte | Produto vendido por vendedor |
| ESTOQUE | N:1 | LOCAL_ESTOQUE | Forte | Estoque localizado em local |
| ENTREGA | N:1 | TRANSPORTADORA | Forte | Entrega realizada por transportadora |
| ENTREGA | N:1 | ENDERECO | Forte | Entrega enviada para endereço |
| CARRINHO | 1:N | ITEM_CARRINHO | Forte | Carrinho contém itens |
| ITEM_CARRINHO | N:1 | PRODUTO | Forte | Item referencia produto |
| CATEGORIA | 1:N | CATEGORIA | Auto | Categoria tem subcategorias |

---

## Fluxo de Estados - Status do Pedido

```
┌──────────────────┐
│   CRIADO         │ ← Pedido criado, aguardando pagamento
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ AGUARDANDO       │ ← Aguardando confirmação de pagamento
│ PAGAMENTO        │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│   PAGO           │ ← Pagamento confirmado
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ EM SEPARAÇÃO     │ ← Produtos sendo separados no estoque
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│   ENVIADO        │ ← Enviado para transportadora
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ EM TRÂNSITO      │ ← Em rota de entrega
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│   ENTREGUE       │ ← Entregue ao cliente
└──────────────────┘

         │ (a qualquer momento)
         │
         ▼
┌──────────────────┐
│   CANCELADO      │ ← Pedido cancelado
└──────────────────┘
```

---

## Resumo de Cardinalidades por Tipo

### Relacionamentos 1:1
- CLIENTE ←→ CARRINHO (um cliente tem um carrinho ativo)

### Relacionamentos 1:N (mais comuns)
- CLIENTE ──► ENDERECO
- CLIENTE ──► PEDIDO
- PEDIDO ──► ITEM_PEDIDO
- PEDIDO ──► PAGAMENTO
- PEDIDO ──► ENTREGA
- PRODUTO ──► ITEM_PEDIDO
- PRODUTO ──► ESTOQUE
- PRODUTO ──► AVALIACAO
- PRODUTO ──► HISTORICO_PRECO
- CARRINHO ──► ITEM_CARRINHO
- VENDEDOR_TERCEIRO ──► PRODUTO
- TRANSPORTADORA ──► ENTREGA
- LOCAL_ESTOQUE ──► ESTOQUE
- CATEGORIA ──► CATEGORIA (auto-relacionamento)

### Relacionamentos N:M
- PRODUTO ←→ CATEGORIA (produto em múltiplas categorias)
- PEDIDO ←→ CUPOM_DESCONTO (pedido usa múltiplos cupons)
- CLIENTE ←→ PRODUTO (via AVALIACAO - ternário)

---

## Visão Geral do Sistema

```
┌────────────────────────────────────────────────────────────────┐
│                      E-COMMERCE SYSTEM                         │
└────────────────────────────────────────────────────────────────┘
                                │
                ┌───────────────┴───────────────┐
                │                               │
        ┌───────▼────────┐            ┌────────▼────────┐
        │  FRONT-END     │            │   MARKETPLACE   │
        │                │            │                 │
        │ • Catálogo     │            │ • Vendedores    │
        │ • Carrinho     │            │ • Comissões     │
        │ • Checkout     │            │ • Performance   │
        └───────┬────────┘            └────────┬────────┘
                │                               │
                └───────────────┬───────────────┘
                                │
                        ┌───────▼────────┐
                        │   CORE DB      │
                        │                │
                        │ • Clientes     │
                        │ • Produtos     │
                        │ • Pedidos      │
                        │ • Pagamentos   │
                        └───────┬────────┘
                                │
                ┌───────────────┼───────────────┐
                │               │               │
        ┌───────▼────┐  ┌──────▼──────┐  ┌────▼────────┐
        │  LOGISTICS │  │  FINANCIAL  │  │   CRM       │
        │            │  │             │  │             │
        │ • Estoque  │  │ • Pagtos    │  │ • Clientes  │
        │ • Entregas │  │ • Cupons    │  │ • Avaliações│
        │ • Rastreio │  │ • Comissões │  │ • Marketing │
        └────────────┘  └─────────────┘  └─────────────┘
```

---

> **Nota:** Este diagrama representa o modelo conceitual completo. Para implementação, 
> deve ser convertido para modelo lógico relacional, considerando normalização, 
> índices e otimizações específicas do SGBD escolhido.
