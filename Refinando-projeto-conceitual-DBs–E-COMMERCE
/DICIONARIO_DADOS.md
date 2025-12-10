# Dicionário de Dados - E-commerce Database

## 📖 Índice
1. [CLIENTE](#1-cliente)
2. [PESSOA_FISICA](#2-pessoa_fisica)
3. [PESSOA_JURIDICA](#3-pessoa_juridica)
4. [ENDERECO](#4-endereco)
5. [PRODUTO](#5-produto)
6. [CATEGORIA](#6-categoria)
7. [ESTOQUE](#7-estoque)
8. [LOCAL_ESTOQUE](#8-local_estoque)
9. [PEDIDO](#9-pedido)
10. [ITEM_PEDIDO](#10-item_pedido)
11. [VENDEDOR_TERCEIRO](#11-vendedor_terceiro)
12. [PAGAMENTO](#12-pagamento)
13. [CARTAO_CREDITO](#13-cartao_credito)
14. [BOLETO](#14-boleto)
15. [PIX](#15-pix)
16. [ENTREGA](#16-entrega)
17. [TRANSPORTADORA](#17-transportadora)
18. [AVALIACAO](#18-avaliacao)
19. [CARRINHO](#19-carrinho)
20. [ITEM_CARRINHO](#20-item_carrinho)
21. [CUPOM_DESCONTO](#21-cupom_desconto)
22. [HISTORICO_PRECO](#22-historico_preco)

---

## 1. CLIENTE

**Descrição:** Entidade superclasse que representa todos os clientes do e-commerce.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_cliente | INT | - | Sim | PK | Identificador único do cliente | Auto-incremento, > 0 |
| nome | VARCHAR | 200 | Sim | - | Nome completo do cliente | Min 3 caracteres |
| email | VARCHAR | 150 | Sim | UK | Email para contato | Formato válido de email |
| telefone | VARCHAR | 20 | Não | - | Telefone principal | Formato: (XX) XXXXX-XXXX |
| data_cadastro | DATETIME | - | Sim | - | Data/hora do cadastro | Default: NOW() |
| status_conta | ENUM | - | Sim | - | Status da conta | {'ativo', 'inativo', 'bloqueado'} |

**Índices:**
- PRIMARY KEY (id_cliente)
- UNIQUE INDEX (email)
- INDEX (status_conta)

**Constraints:**
- CHECK (nome NOT NULL AND LENGTH(nome) >= 3)
- CHECK (email LIKE '%@%.%')

---

## 2. PESSOA_FISICA

**Descrição:** Especialização de CLIENTE para pessoas físicas.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_cliente | INT | - | Sim | PK, FK | Referência para CLIENTE | REFERENCES CLIENTE(id_cliente) |
| cpf | VARCHAR | 14 | Sim | UK | CPF do cliente | Formato: XXX.XXX.XXX-XX |
| data_nascimento | DATE | - | Sim | - | Data de nascimento | Idade >= 18 anos |
| genero | ENUM | - | Não | - | Gênero | {'M', 'F', 'Outro', 'Prefiro não informar'} |

**Índices:**
- PRIMARY KEY (id_cliente)
- UNIQUE INDEX (cpf)

**Constraints:**
- CHECK (DATEDIFF(NOW(), data_nascimento) >= 18 years)
- FOREIGN KEY (id_cliente) REFERENCES CLIENTE(id_cliente) ON DELETE CASCADE

---

## 3. PESSOA_JURIDICA

**Descrição:** Especialização de CLIENTE para pessoas jurídicas.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_cliente | INT | - | Sim | PK, FK | Referência para CLIENTE | REFERENCES CLIENTE(id_cliente) |
| cnpj | VARCHAR | 18 | Sim | UK | CNPJ da empresa | Formato: XX.XXX.XXX/XXXX-XX |
| razao_social | VARCHAR | 200 | Sim | - | Razão social da empresa | Min 3 caracteres |
| inscricao_estadual | VARCHAR | 20 | Não | - | Inscrição estadual | - |

**Índices:**
- PRIMARY KEY (id_cliente)
- UNIQUE INDEX (cnpj)

**Constraints:**
- FOREIGN KEY (id_cliente) REFERENCES CLIENTE(id_cliente) ON DELETE CASCADE

---

## 4. ENDERECO

**Descrição:** Endereços dos clientes para entrega e cobrança.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_endereco | INT | - | Sim | PK | Identificador único do endereço | Auto-incremento |
| id_cliente | INT | - | Sim | FK | Referência para o cliente | REFERENCES CLIENTE(id_cliente) |
| tipo_endereco | ENUM | - | Sim | - | Tipo do endereço | {'residencial', 'comercial', 'entrega', 'cobranca'} |
| cep | VARCHAR | 10 | Sim | - | CEP | Formato: XXXXX-XXX |
| logradouro | VARCHAR | 200 | Sim | - | Nome da rua/avenida | - |
| numero | VARCHAR | 20 | Sim | - | Número do imóvel | - |
| complemento | VARCHAR | 100 | Não | - | Complemento | - |
| bairro | VARCHAR | 100 | Sim | - | Bairro | - |
| cidade | VARCHAR | 100 | Sim | - | Cidade | - |
| estado | CHAR | 2 | Sim | - | UF do estado | Sigla válida (SP, RJ, etc) |
| pais | VARCHAR | 50 | Sim | - | País | Default: 'Brasil' |
| principal | BOOLEAN | - | Sim | - | Endereço principal | Default: FALSE |

**Índices:**
- PRIMARY KEY (id_endereco)
- INDEX (id_cliente)
- INDEX (cep)

**Constraints:**
- FOREIGN KEY (id_cliente) REFERENCES CLIENTE(id_cliente) ON DELETE CASCADE
- CHECK (apenas um endereço principal por cliente)

---

## 5. PRODUTO

**Descrição:** Produtos disponíveis para venda no e-commerce.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_produto | INT | - | Sim | PK | Identificador único do produto | Auto-incremento |
| id_vendedor | INT | - | Não | FK | Vendedor terceiro | REFERENCES VENDEDOR_TERCEIRO |
| nome | VARCHAR | 200 | Sim | - | Nome do produto | Min 3 caracteres |
| descricao | TEXT | - | Sim | - | Descrição detalhada | Min 10 caracteres |
| preco | DECIMAL | 10,2 | Sim | - | Preço unitário | >= 0.01 |
| marca | VARCHAR | 100 | Não | - | Marca do produto | - |
| modelo | VARCHAR | 100 | Não | - | Modelo | - |
| peso | DECIMAL | 8,3 | Não | - | Peso em kg | > 0 |
| dimensao_comprimento | DECIMAL | 8,2 | Não | - | Comprimento em cm | > 0 |
| dimensao_largura | DECIMAL | 8,2 | Não | - | Largura em cm | > 0 |
| dimensao_altura | DECIMAL | 8,2 | Não | - | Altura em cm | > 0 |
| status | ENUM | - | Sim | - | Status do produto | {'ativo', 'inativo', 'descontinuado'} |
| data_cadastro | DATETIME | - | Sim | - | Data de cadastro | Default: NOW() |
| avaliacao_media | DECIMAL | 3,2 | Não | - | Avaliação média (derivado) | 0.00 a 5.00 |

**Índices:**
- PRIMARY KEY (id_produto)
- INDEX (nome)
- INDEX (marca, modelo)
- INDEX (status)
- INDEX (id_vendedor)

**Constraints:**
- FOREIGN KEY (id_vendedor) REFERENCES VENDEDOR_TERCEIRO(id_vendedor)
- CHECK (preco > 0)
- CHECK (avaliacao_media BETWEEN 0 AND 5)

---

## 6. CATEGORIA

**Descrição:** Categorias para organização hierárquica de produtos.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_categoria | INT | - | Sim | PK | Identificador único da categoria | Auto-incremento |
| id_categoria_pai | INT | - | Não | FK | Categoria pai (auto-referência) | REFERENCES CATEGORIA(id_categoria) |
| nome | VARCHAR | 100 | Sim | - | Nome da categoria | Min 2 caracteres |
| descricao | TEXT | - | Não | - | Descrição da categoria | - |

**Índices:**
- PRIMARY KEY (id_categoria)
- INDEX (id_categoria_pai)
- UNIQUE INDEX (nome, id_categoria_pai)

**Constraints:**
- FOREIGN KEY (id_categoria_pai) REFERENCES CATEGORIA(id_categoria) ON DELETE SET NULL

---

## 7. ESTOQUE

**Descrição:** Controle de estoque dos produtos.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_estoque | INT | - | Sim | PK | Identificador único do estoque | Auto-incremento |
| id_produto | INT | - | Sim | FK | Referência para o produto | REFERENCES PRODUTO(id_produto) |
| id_local | INT | - | Sim | FK | Local de armazenamento | REFERENCES LOCAL_ESTOQUE(id_local) |
| quantidade | INT | - | Sim | - | Quantidade disponível | >= 0 |
| quantidade_reservada | INT | - | Sim | - | Quantidade reservada | >= 0, Default: 0 |
| quantidade_minima | INT | - | Sim | - | Estoque mínimo | >= 0, Default: 5 |
| ultima_atualizacao | DATETIME | - | Sim | - | Data da última atualização | Default: NOW() |

**Índices:**
- PRIMARY KEY (id_estoque)
- UNIQUE INDEX (id_produto, id_local)
- INDEX (id_produto)
- INDEX (id_local)

**Constraints:**
- FOREIGN KEY (id_produto) REFERENCES PRODUTO(id_produto) ON DELETE CASCADE
- FOREIGN KEY (id_local) REFERENCES LOCAL_ESTOQUE(id_local)
- CHECK (quantidade >= 0)
- CHECK (quantidade_reservada >= 0)
- CHECK (quantidade_reservada <= quantidade)

---

## 8. LOCAL_ESTOQUE

**Descrição:** Locais de armazenamento (centros de distribuição, lojas).

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_local | INT | - | Sim | PK | Identificador único do local | Auto-incremento |
| nome | VARCHAR | 150 | Sim | - | Nome do local | Min 3 caracteres |
| tipo | ENUM | - | Sim | - | Tipo do local | {'CD', 'loja_fisica', 'parceiro'} |
| cep | VARCHAR | 10 | Sim | - | CEP | Formato: XXXXX-XXX |
| logradouro | VARCHAR | 200 | Sim | - | Endereço | - |
| numero | VARCHAR | 20 | Sim | - | Número | - |
| complemento | VARCHAR | 100 | Não | - | Complemento | - |
| bairro | VARCHAR | 100 | Sim | - | Bairro | - |
| cidade | VARCHAR | 100 | Sim | - | Cidade | - |
| estado | CHAR | 2 | Sim | - | UF | Sigla válida |
| capacidade | INT | - | Não | - | Capacidade máxima | > 0 |
| responsavel | VARCHAR | 150 | Não | - | Nome do responsável | - |

**Índices:**
- PRIMARY KEY (id_local)
- INDEX (tipo)
- INDEX (cidade, estado)

---

## 9. PEDIDO

**Descrição:** Pedidos realizados pelos clientes.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_pedido | INT | - | Sim | PK | Identificador único do pedido | Auto-incremento |
| id_cliente | INT | - | Sim | FK | Referência para o cliente | REFERENCES CLIENTE(id_cliente) |
| data_pedido | DATETIME | - | Sim | - | Data/hora do pedido | Default: NOW() |
| status_pedido | ENUM | - | Sim | - | Status atual | {'aguardando_pagamento', 'pago', 'em_separacao', 'enviado', 'entregue', 'cancelado'} |
| valor_produtos | DECIMAL | 10,2 | Sim | - | Valor total dos produtos | >= 0 |
| valor_frete | DECIMAL | 10,2 | Sim | - | Valor do frete | >= 0 |
| valor_desconto | DECIMAL | 10,2 | Sim | - | Valor de desconto | >= 0, Default: 0 |
| valor_total | DECIMAL | 10,2 | Sim | - | Valor total (derivado) | valor_produtos + valor_frete - valor_desconto |
| observacoes | TEXT | - | Não | - | Observações do cliente | Max 500 caracteres |

**Índices:**
- PRIMARY KEY (id_pedido)
- INDEX (id_cliente)
- INDEX (status_pedido)
- INDEX (data_pedido)

**Constraints:**
- FOREIGN KEY (id_cliente) REFERENCES CLIENTE(id_cliente)
- CHECK (valor_total = valor_produtos + valor_frete - valor_desconto)
- CHECK (valor_total > 0)

---

## 10. ITEM_PEDIDO

**Descrição:** Itens que compõem um pedido.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_item | INT | - | Sim | PK | Identificador único do item | Auto-incremento |
| id_pedido | INT | - | Sim | FK | Referência para o pedido | REFERENCES PEDIDO(id_pedido) |
| id_produto | INT | - | Sim | FK | Referência para o produto | REFERENCES PRODUTO(id_produto) |
| id_vendedor | INT | - | Não | FK | Vendedor do item | REFERENCES VENDEDOR_TERCEIRO |
| quantidade | INT | - | Sim | - | Quantidade do produto | > 0 |
| preco_unitario | DECIMAL | 10,2 | Sim | - | Preço no momento da compra | > 0 |
| desconto | DECIMAL | 10,2 | Sim | - | Desconto aplicado | >= 0, Default: 0 |
| subtotal | DECIMAL | 10,2 | Sim | - | Subtotal (derivado) | (quantidade * preco_unitario) - desconto |
| status_item | ENUM | - | Sim | - | Status do item | {'aguardando', 'processando', 'enviado', 'entregue', 'cancelado'} |

**Índices:**
- PRIMARY KEY (id_item)
- INDEX (id_pedido)
- INDEX (id_produto)
- INDEX (id_vendedor)

**Constraints:**
- FOREIGN KEY (id_pedido) REFERENCES PEDIDO(id_pedido) ON DELETE CASCADE
- FOREIGN KEY (id_produto) REFERENCES PRODUTO(id_produto)
- FOREIGN KEY (id_vendedor) REFERENCES VENDEDOR_TERCEIRO(id_vendedor)
- CHECK (quantidade > 0)
- CHECK (preco_unitario > 0)
- CHECK (subtotal = (quantidade * preco_unitario) - desconto)

---

## 11. VENDEDOR_TERCEIRO

**Descrição:** Vendedores terceiros (marketplace).

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_vendedor | INT | - | Sim | PK | Identificador único do vendedor | Auto-incremento |
| razao_social | VARCHAR | 200 | Sim | - | Razão social | Min 3 caracteres |
| nome_fantasia | VARCHAR | 200 | Sim | - | Nome fantasia | Min 3 caracteres |
| cnpj | VARCHAR | 18 | Sim | UK | CNPJ | Formato: XX.XXX.XXX/XXXX-XX |
| email | VARCHAR | 150 | Sim | UK | Email | Formato válido |
| telefone | VARCHAR | 20 | Sim | - | Telefone | - |
| taxa_comissao | DECIMAL | 5,2 | Sim | - | Taxa de comissão (%) | 0 a 100 |
| avaliacao | DECIMAL | 3,2 | Não | - | Avaliação média | 0.00 a 5.00 |
| data_cadastro | DATETIME | - | Sim | - | Data de cadastro | Default: NOW() |
| status | ENUM | - | Sim | - | Status | {'ativo', 'suspenso', 'inativo'} |

**Índices:**
- PRIMARY KEY (id_vendedor)
- UNIQUE INDEX (cnpj)
- UNIQUE INDEX (email)
- INDEX (status)

**Constraints:**
- CHECK (taxa_comissao BETWEEN 0 AND 100)
- CHECK (avaliacao BETWEEN 0 AND 5)

---

## 12. PAGAMENTO

**Descrição:** Superclasse para pagamentos de pedidos.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_pagamento | INT | - | Sim | PK | Identificador único do pagamento | Auto-incremento |
| id_pedido | INT | - | Sim | FK | Referência para o pedido | REFERENCES PEDIDO(id_pedido) |
| valor_pago | DECIMAL | 10,2 | Sim | - | Valor pago | > 0 |
| data_pagamento | DATETIME | - | Sim | - | Data/hora do pagamento | Default: NOW() |
| status_pagamento | ENUM | - | Sim | - | Status | {'pendente', 'aprovado', 'recusado', 'estornado'} |

**Índices:**
- PRIMARY KEY (id_pagamento)
- INDEX (id_pedido)
- INDEX (status_pagamento)

**Constraints:**
- FOREIGN KEY (id_pedido) REFERENCES PEDIDO(id_pedido) ON DELETE CASCADE
- CHECK (valor_pago > 0)

---

## 13. CARTAO_CREDITO

**Descrição:** Especialização de PAGAMENTO para cartão de crédito.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_pagamento | INT | - | Sim | PK, FK | Referência para PAGAMENTO | REFERENCES PAGAMENTO |
| numero_cartao | VARCHAR | 255 | Sim | - | Número criptografado | Últimos 4 dígitos visíveis |
| nome_titular | VARCHAR | 150 | Sim | - | Nome no cartão | - |
| data_validade | DATE | - | Sim | - | Validade | Formato: MM/YYYY |
| bandeira | ENUM | - | Sim | - | Bandeira | {'Visa', 'Mastercard', 'Elo', 'Amex', 'Hipercard'} |
| parcelas | INT | - | Sim | - | Número de parcelas | 1 a 12 |

**Constraints:**
- FOREIGN KEY (id_pagamento) REFERENCES PAGAMENTO(id_pagamento) ON DELETE CASCADE
- CHECK (parcelas BETWEEN 1 AND 12)
- CHECK (data_validade > NOW())

---

## 14. BOLETO

**Descrição:** Especialização de PAGAMENTO para boleto bancário.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_pagamento | INT | - | Sim | PK, FK | Referência para PAGAMENTO | REFERENCES PAGAMENTO |
| codigo_barras | VARCHAR | 47 | Sim | UK | Código de barras | 47 dígitos |
| linha_digitavel | VARCHAR | 54 | Sim | - | Linha digitável | 54 dígitos |
| data_vencimento | DATE | - | Sim | - | Data de vencimento | >= data_pedido + 3 dias |

**Constraints:**
- FOREIGN KEY (id_pagamento) REFERENCES PAGAMENTO(id_pagamento) ON DELETE CASCADE
- CHECK (LENGTH(codigo_barras) = 47)

---

## 15. PIX

**Descrição:** Especialização de PAGAMENTO para PIX.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_pagamento | INT | - | Sim | PK, FK | Referência para PAGAMENTO | REFERENCES PAGAMENTO |
| chave_pix | VARCHAR | 150 | Sim | - | Chave PIX utilizada | - |
| txid | VARCHAR | 100 | Sim | UK | ID da transação | Único |
| qr_code | TEXT | - | Sim | - | Código QR em base64 | - |

**Constraints:**
- FOREIGN KEY (id_pagamento) REFERENCES PAGAMENTO(id_pagamento) ON DELETE CASCADE

---

## 16. ENTREGA

**Descrição:** Entregas dos pedidos.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_entrega | INT | - | Sim | PK | Identificador único da entrega | Auto-incremento |
| id_pedido | INT | - | Sim | FK | Referência para o pedido | REFERENCES PEDIDO(id_pedido) |
| id_endereco | INT | - | Sim | FK | Endereço de entrega | REFERENCES ENDERECO(id_endereco) |
| id_transportadora | INT | - | Sim | FK | Transportadora | REFERENCES TRANSPORTADORA |
| tipo_frete | ENUM | - | Sim | - | Tipo | {'PAC', 'SEDEX', 'expresso', 'normal', 'agendada'} |
| codigo_rastreio | VARCHAR | 50 | Não | UK | Código de rastreamento | Único |
| data_postagem | DATE | - | Não | - | Data de postagem | - |
| data_previsao | DATE | - | Não | - | Previsão de entrega | >= data_postagem |
| data_entrega | DATE | - | Não | - | Data efetiva de entrega | - |
| status_entrega | ENUM | - | Sim | - | Status | {'preparacao', 'postado', 'transito', 'saiu_entrega', 'entregue', 'extraviado'} |
| valor_frete | DECIMAL | 10,2 | Sim | - | Valor do frete | >= 0 |
| tentativas_entrega | INT | - | Sim | - | Tentativas | >= 0, Default: 0 |

**Índices:**
- PRIMARY KEY (id_entrega)
- UNIQUE INDEX (codigo_rastreio)
- INDEX (id_pedido)
- INDEX (status_entrega)

**Constraints:**
- FOREIGN KEY (id_pedido) REFERENCES PEDIDO(id_pedido) ON DELETE CASCADE
- FOREIGN KEY (id_endereco) REFERENCES ENDERECO(id_endereco)
- FOREIGN KEY (id_transportadora) REFERENCES TRANSPORTADORA(id_transportadora)

---

## 17. TRANSPORTADORA

**Descrição:** Transportadoras parceiras.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_transportadora | INT | - | Sim | PK | Identificador único | Auto-incremento |
| nome | VARCHAR | 150 | Sim | - | Nome da transportadora | Min 3 caracteres |
| cnpj | VARCHAR | 18 | Sim | UK | CNPJ | Formato válido |
| telefone | VARCHAR | 20 | Sim | - | Telefone | - |
| email | VARCHAR | 150 | Sim | - | Email | Formato válido |
| site_rastreio | VARCHAR | 255 | Não | - | URL para rastreamento | URL válida |
| prazo_medio | INT | - | Sim | - | Prazo médio (dias) | > 0 |
| taxa_base | DECIMAL | 10,2 | Sim | - | Taxa base de frete | >= 0 |

**Índices:**
- PRIMARY KEY (id_transportadora)
- UNIQUE INDEX (cnpj)

---

## 18. AVALIACAO

**Descrição:** Avaliações de produtos pelos clientes.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_avaliacao | INT | - | Sim | PK | Identificador único | Auto-incremento |
| id_produto | INT | - | Sim | FK | Produto avaliado | REFERENCES PRODUTO(id_produto) |
| id_cliente | INT | - | Sim | FK | Cliente avaliador | REFERENCES CLIENTE(id_cliente) |
| id_pedido | INT | - | Sim | FK | Pedido relacionado | REFERENCES PEDIDO(id_pedido) |
| nota | INT | - | Sim | - | Nota | 1 a 5 |
| titulo | VARCHAR | 150 | Sim | - | Título | Min 3, Max 150 chars |
| comentario | TEXT | - | Não | - | Comentário | Max 2000 caracteres |
| data_avaliacao | DATETIME | - | Sim | - | Data da avaliação | Default: NOW() |
| verificado | BOOLEAN | - | Sim | - | Compra verificada | Default: TRUE |
| util_sim | INT | - | Sim | - | Votos útil | >= 0, Default: 0 |
| util_nao | INT | - | Sim | - | Votos não útil | >= 0, Default: 0 |

**Índices:**
- PRIMARY KEY (id_avaliacao)
- INDEX (id_produto)
- INDEX (id_cliente)
- UNIQUE INDEX (id_produto, id_cliente, id_pedido)

**Constraints:**
- FOREIGN KEY (id_produto) REFERENCES PRODUTO(id_produto) ON DELETE CASCADE
- FOREIGN KEY (id_cliente) REFERENCES CLIENTE(id_cliente)
- FOREIGN KEY (id_pedido) REFERENCES PEDIDO(id_pedido)
- CHECK (nota BETWEEN 1 AND 5)

---

## 19. CARRINHO

**Descrição:** Carrinho de compras do cliente.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_carrinho | INT | - | Sim | PK | Identificador único | Auto-incremento |
| id_cliente | INT | - | Sim | FK, UK | Cliente dono do carrinho | REFERENCES CLIENTE(id_cliente) |
| data_criacao | DATETIME | - | Sim | - | Data de criação | Default: NOW() |
| data_ultima_atualizacao | DATETIME | - | Sim | - | Última atualização | Default: NOW() |
| status | ENUM | - | Sim | - | Status | {'ativo', 'abandonado', 'convertido'} |

**Índices:**
- PRIMARY KEY (id_carrinho)
- UNIQUE INDEX (id_cliente)
- INDEX (status)

**Constraints:**
- FOREIGN KEY (id_cliente) REFERENCES CLIENTE(id_cliente) ON DELETE CASCADE

---

## 20. ITEM_CARRINHO

**Descrição:** Itens no carrinho de compras.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_item_carrinho | INT | - | Sim | PK | Identificador único | Auto-incremento |
| id_carrinho | INT | - | Sim | FK | Referência para carrinho | REFERENCES CARRINHO(id_carrinho) |
| id_produto | INT | - | Sim | FK | Produto no carrinho | REFERENCES PRODUTO(id_produto) |
| quantidade | INT | - | Sim | - | Quantidade | > 0 |
| data_adicao | DATETIME | - | Sim | - | Data de adição | Default: NOW() |

**Índices:**
- PRIMARY KEY (id_item_carrinho)
- UNIQUE INDEX (id_carrinho, id_produto)
- INDEX (id_carrinho)
- INDEX (id_produto)

**Constraints:**
- FOREIGN KEY (id_carrinho) REFERENCES CARRINHO(id_carrinho) ON DELETE CASCADE
- FOREIGN KEY (id_produto) REFERENCES PRODUTO(id_produto)
- CHECK (quantidade > 0)

---

## 21. CUPOM_DESCONTO

**Descrição:** Cupons promocionais.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_cupom | INT | - | Sim | PK | Identificador único | Auto-incremento |
| codigo | VARCHAR | 50 | Sim | UK | Código do cupom | Uppercase, único |
| descricao | VARCHAR | 255 | Não | - | Descrição | - |
| tipo_desconto | ENUM | - | Sim | - | Tipo | {'percentual', 'valor_fixo'} |
| valor_desconto | DECIMAL | 10,2 | Sim | - | Valor ou % | > 0 |
| valor_minimo | DECIMAL | 10,2 | Sim | - | Valor mínimo pedido | >= 0, Default: 0 |
| data_inicio | DATE | - | Sim | - | Data de início | - |
| data_fim | DATE | - | Sim | - | Data de fim | >= data_inicio |
| quantidade_disponivel | INT | - | Sim | - | Quantidade disponível | >= 0 |
| quantidade_usada | INT | - | Sim | - | Quantidade usada | >= 0, Default: 0 |
| ativo | BOOLEAN | - | Sim | - | Status | Default: TRUE |

**Índices:**
- PRIMARY KEY (id_cupom)
- UNIQUE INDEX (codigo)
- INDEX (ativo, data_inicio, data_fim)

**Constraints:**
- CHECK (data_fim >= data_inicio)
- CHECK (quantidade_usada <= quantidade_disponivel)

---

## 22. HISTORICO_PRECO

**Descrição:** Histórico de alterações de preços.

| Atributo | Tipo | Tamanho | Obrigatório | Chave | Descrição | Domínio/Restrições |
|----------|------|---------|-------------|-------|-----------|-------------------|
| id_historico | INT | - | Sim | PK | Identificador único | Auto-incremento |
| id_produto | INT | - | Sim | FK | Produto | REFERENCES PRODUTO(id_produto) |
| preco_anterior | DECIMAL | 10,2 | Sim | - | Preço anterior | >= 0 |
| preco_novo | DECIMAL | 10,2 | Sim | - | Novo preço | >= 0 |
| data_alteracao | DATETIME | - | Sim | - | Data da alteração | Default: NOW() |
| motivo | VARCHAR | 255 | Não | - | Motivo da alteração | - |
| usuario_alteracao | VARCHAR | 150 | Não | - | Usuário que alterou | - |

**Índices:**
- PRIMARY KEY (id_historico)
- INDEX (id_produto, data_alteracao)

**Constraints:**
- FOREIGN KEY (id_produto) REFERENCES PRODUTO(id_produto) ON DELETE CASCADE

---

## 📊 Resumo Estatístico

- **Total de Entidades:** 22
- **Superclasses:** 2 (CLIENTE, PAGAMENTO)
- **Subclasses:** 5 (PESSOA_FISICA, PESSOA_JURIDICA, CARTAO_CREDITO, BOLETO, PIX)
- **Entidades Independentes:** 15
- **Total de Atributos:** Aproximadamente 180
- **Chaves Primárias:** 22
- **Chaves Estrangeiras:** Aproximadamente 30
- **Chaves Únicas (UK):** 12

---

## 🔐 Convenções de Nomenclatura

1. **Entidades:** UPPERCASE com underscore (NOME_ENTIDADE)
2. **Atributos:** lowercase com underscore (nome_atributo)
3. **Chaves Primárias:** Sempre id_nome_entidade
4. **Chaves Estrangeiras:** Mesmo nome da PK referenciada
5. **Booleanos:** Prefixo com verbo (is_, tem_, possui_)
6. **Datas:** Prefixo data_ ou sufixo _date
7. **Status/Enum:** snake_case lowercase

---

> **Nota:** Este dicionário deve ser mantido atualizado conforme evoluções do modelo de dados.
