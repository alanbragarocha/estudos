# 🗄️ Construindo seu Primeiro Projeto Lógico de Banco de Dados

![Status](https://img.shields.io/badge/Status-Completo-brightgreen)
![Nível](https://img.shields.io/badge/Nível-19-blue)
![XP](https://img.shields.io/badge/XP-35850%2F35902-orange)

## 📋 Sobre o Projeto

Este projeto apresenta o desenvolvimento completo de um banco de dados relacional, desde a concepção do modelo conceitual (ER) até a implementação física com SQL. O objetivo é construir uma base sólida de conhecimento em modelagem de dados e aplicação prática de banco de dados relacionais.

## 🎯 Objetivos de Aprendizagem

- Compreender os fundamentos da modelagem de dados
- Transformar modelos conceituais (ER) em modelos lógicos relacionais
- Implementar esquemas de banco de dados usando SQL
- Persistir e recuperar dados através de consultas SQL
- Aplicar boas práticas de design de banco de dados

## 📚 Conteúdo do Curso

### 1. Fundamentos
- **Apresentando o Desafio de Projeto Lógico para Banco de Dados**
  - Introdução aos conceitos de modelagem
  - Definição dos requisitos do projeto
  - Visão geral da arquitetura

### 2. Modelagem Conceitual
- **Considerações sobre a Variação Esquema ER**
  - Entidades e relacionamentos
  - Cardinalidade e participação
  - Atributos e chaves

### 3. Modelo Lógico
- **Criando esquema Relacional a partir do Esquema Conceitual**
  - Mapeamento de entidades para tabelas
  - Definição de chaves primárias e estrangeiras
  - Normalização de dados

### 4. Implementação SQL
O projeto inclui 6 partes de implementação SQL:

- **Parte 1**: Criação de tabelas principais
- **Parte 2**: Definição de relacionamentos e constraints
- **Parte 3**: Implementação de índices
- **Parte 4**: Criação de views
- **Parte 5**: Procedures e triggers
- **Parte 6**: Otimizações e ajustes finais

### 5. Operações de Dados
- **Persistindo e Recuperando Dados**
  - Operações CRUD (Create, Read, Update, Delete)
  - Consultas complexas com JOINs
  - Agregações e subconsultas

## 🛠️ Tecnologias Utilizadas

- **SQL** - Linguagem de consulta estruturada
- **MySQL/PostgreSQL** - Sistema de gerenciamento de banco de dados
- **DBeaver/MySQL Workbench** - Ferramentas de administração (opcional)

## 📁 Estrutura do Projeto

```
projeto-logico-bd/
│
├── README.md
├── docs/
│   ├── modelo-conceitual.md
│   ├── modelo-logico.md
│   └── dicionario-dados.md
│
├── scripts/
│   ├── 01-create-tables.sql
│   ├── 02-constraints.sql
│   ├── 03-indexes.sql
│   ├── 04-views.sql
│   ├── 05-procedures.sql
│   ├── 06-optimizations.sql
│   └── 07-sample-data.sql
│
└── queries/
    ├── consultas-basicas.sql
    ├── consultas-complexas.sql
    └── relatorios.sql
```

## 🚀 Como Executar

### Pré-requisitos

```bash
# MySQL 8.0+ ou PostgreSQL 12+
# Acesso ao servidor de banco de dados
```

### Instalação

1. **Clone o repositório** (se aplicável)
```bash
git clone [url-do-repositorio]
cd projeto-logico-bd
```

2. **Execute os scripts na ordem**
```bash
# Conecte-se ao seu servidor MySQL/PostgreSQL
mysql -u usuario -p

# Execute os scripts sequencialmente
source scripts/01-create-tables.sql;
source scripts/02-constraints.sql;
source scripts/03-indexes.sql;
source scripts/04-views.sql;
source scripts/05-procedures.sql;
source scripts/06-optimizations.sql;
source scripts/07-sample-data.sql;
```

3. **Teste as consultas**
```bash
source queries/consultas-basicas.sql;
```

## 💡 Exemplos de Uso

### Criação de Tabela
```sql
CREATE TABLE clientes (
    id_cliente INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Consulta com JOIN
```sql
SELECT c.nome, p.descricao, pd.quantidade
FROM clientes c
INNER JOIN pedidos pd ON c.id_cliente = pd.id_cliente
INNER JOIN produtos p ON pd.id_produto = p.id_produto
WHERE pd.data_pedido > '2024-01-01';
```

### Procedure
```sql
DELIMITER //
CREATE PROCEDURE calcular_total_pedido(IN pedido_id INT)
BEGIN
    SELECT SUM(quantidade * preco_unitario) AS total
    FROM itens_pedido
    WHERE id_pedido = pedido_id;
END //
DELIMITER ;
```

## 📊 Modelo de Dados

O projeto implementa um modelo de dados completo que inclui:

- **Entidades principais**: Clientes, Produtos, Pedidos
- **Relacionamentos**: 1:N, N:M com tabelas associativas
- **Constraints**: Primary Keys, Foreign Keys, Unique, Not Null
- **Índices**: Para otimização de consultas

## ✅ Boas Práticas Implementadas

- ✔️ Normalização até a 3ª Forma Normal (3FN)
- ✔️ Nomenclatura consistente (snake_case)
- ✔️ Documentação de constraints
- ✔️ Uso de índices em colunas frequentemente consultadas
- ✔️ Validação de integridade referencial
- ✔️ Comentários explicativos no código SQL

## 🎓 Conceitos Aprendidos

### Modelagem
- Modelo Entidade-Relacionamento (ER)
- Modelo Relacional
- Normalização de dados
- Integridade referencial

### SQL
- DDL (Data Definition Language)
- DML (Data Manipulation Language)
- DCL (Data Control Language)
- TCL (Transaction Control Language)

### Performance
- Índices e otimização
- Planos de execução
- Tuning de consultas

## 📈 Próximos Passos

- [ ] Implementar stored procedures mais complexas
- [ ] Adicionar triggers para auditoria
- [ ] Criar views materializadas
- [ ] Implementar particionamento de tabelas
- [ ] Configurar replicação
- [ ] Desenvolver backup automatizado

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto é parte de um curso educacional e está disponível para fins de aprendizado.

## 👤 Autor

**Seu Nome**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [seu-perfil](https://linkedin.com/in/seu-perfil)

## 🙏 Agradecimentos

- DIO (Digital Innovation One) pela oportunidade de aprendizado
- Comunidade de desenvolvedores por compartilhar conhecimento
- Instrutores do curso pela excelente didática

---

⭐ **Se este projeto foi útil para você, considere dar uma estrela!**

📚 **Continue aprendendo e evoluindo suas habilidades em banco de dados!**

---

*Projeto desenvolvido como parte do bootcamp da DIO - Nível 19*
