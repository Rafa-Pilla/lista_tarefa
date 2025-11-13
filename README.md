# lista_tarefa
Este projeto é uma aplicação simples de Lista de Tarefas desenvolvida puramente com tecnologias front-end (HTML, CSS e JavaScript). Ele permite que o usuário gerencie suas atividades diárias, adicionando novos itens, marcando-os como concluídos e excluindo-os da lista.



## 🛠️ Tecnologias Utilizadas  
O projeto utiliza o seguinte stack de desenvolvimento:  
**HTML5**: Para a estruturação semântica da página.  
**CSS3**: Para a estilização e responsividade da interface.  
**JavaScript**: Para toda a lógica de manipulação da lista.  



## 🚀 Instalação e Execução  
Como este é um projeto puramente front-end, sua execução é simples.   
**Pré-requisitos**  
Para rodar o projeto, você só precisa de um navegador moderno que suporte HTML5, CSS3 e JavaScript.  
**Passos para Iniciar**  
1. Clone o repositório para a sua máquina local  
2. Navegue até a pasta do projeto  
3. Abra o arquivo index.html diretamente no seu navegador.  



## 💻 Funcionalidades   
Principais Ação - Descrição   
- Adicionar Tarefa - Faz a inclusão de tarefas no menu (É possível adicionar uma tarefa pressionando a tecla Enter).  
- Marcar como Concluída - Alterna o status da tarefa para 'feita'.  
- Excluir Tarefa - Remove permanentemente o item da lista.  



## 🧠 Lógica JavaScript Implementada  
O coração da aplicação reside nos seguintes métodos em JavaScript:  
- add_tarefa: Responsável pela inclusão de novos itens na interface. Possui um validador para evitar a adição de tarefas vazias (apenas espaços em branco). Limpa o campo de inserção após cada adição.  
- feito: Utiliza o método JavaScript toggle para alternar a classe de estilização do item, alterando seu status para concluída.  
- deletar: Utiliza o método JavaScript remove para remover o elemento correspondente do DOM.  
