# Missão Evangelizar

Jogo de evangelização católica baseado na web, construído com HTML, CSS e JavaScript. Implementação puramente client-side usando localStorage para persistência de dados.

## Estrutura do Projeto

```
missao-evangelizar/
├── index.html          # Ponto de entrada principal
├── style.css           # Estilos com tema católico
├── script.js           # Lógica do jogo e gerenciamento de estado
├── assets/
│   ├── images/         # Imagens e ícones do jogo
│   ├── sounds/         # Música católica e efeitos sonoros
│   └── fonts/          # Fontes personalizadas (opcional)
├── data/
│   └── questions.json  # Perguntas e missões católicas
└── README.md           # Documentação
```

## Como Executar

1. Abra o arquivo `index.html` em qualquer navegador moderno.
2. O jogo funciona completamente offline, salvando progresso no localStorage do navegador.

## Funcionalidades

### Interface do Usuário
- **Menu Principal**: Botões para Jogar, Perfil, Chat, Ranking, Sair
- **Tela de Jogo**: Interface de missão com perguntas/respostas
- **Perfil**: Estatísticas do usuário e progressão de nível
- **Chat**: Interface de chat simulada com santos
- **Ranking**: Leaderboard local

### Mecânicas do Jogo
- **Níveis**:
  - 1: Catequista
  - 5: Missionário
  - 10: Evangelizador
  - 20: Apóstolo
- **Pontos**: Ganhe pontos respondendo corretamente e completando missões
- **Missões**: Perguntas temáticas católicas sobre Bíblia, sacramentos, santos

### Conteúdo Católico
- Referências bíblicas
- Santos: São Pedro, São Paulo, Santa Teresa de Ávila
- Sacramentos e ensinamentos da Igreja

### Armazenamento de Dados (localStorage)
- `users`: Array de objetos de usuário
- `currentUser`: Usuário logado atual
- `missions`: Missões disponíveis
- `chatMessages`: Histórico de chat simulado
- `ranking`: Dados de ranking local

## Considerações Técnicas
- Sem necessidade de servidor backend
- Design responsivo para diferentes tamanhos de tela
- Interface em português
- Fácil extensão com mais missões

## Próximos Passos
- Adicionar mais perguntas e missões
- Incluir áudios reais de hinos católicos
- Implementar imagens e ícones temáticos
- Adicionar sistema de login/register
- Deploy para GitHub Pages ou similar

## Contribuições
Sinta-se à vontade para contribuir adicionando mais conteúdo católico ou melhorias!