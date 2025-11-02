let contador = 0;

let input = document.getElementById('input_tarefa');

let botao = document.getElementById('botao_add');

let main = document.getElementById('area_lista');

function add_tarefa () {
    //Pega valor do input

    let valorInput = input.value;

    //função trim é uma forma mais simpres de verificar se é um valor vazio, nulo ou indefinido

    if ((!valorInput || valorInput.trim() === "")) {
        return "inválido";
    } else {
        ++contador;

        let novoItem = 
        `<div id="${contador}" class="item">

        <div onclick="feito(${contador})" class="item_icone">
            <i id="icone_${contador}" class="material-symbols-outlined">radio_button_unchecked</i> 
        </div>

        <div class="item_tarefa">
            ${valorInput}
        </div>

        <div class="item_botao">
            <button onclick="deletar(${contador})" class="delete"><i class="material-symbols-outlined">delete</i></button>
        </div>

        </div>`;
        
        //Adicionar novo item
        main.innerHTML += novoItem;

        //Zerar campo de input
        input.value = " ";
        input.focus();
    }
}

//Para o código prestar atenção para quando um evento acontecer
input.addEventListener("keyup", function(event){
    if (event.keyCode === 13) {
        event.preventDefault();
        botao.click();
    }
})

function deletar(id){
   var tarefa = document.getElementById(id);
   tarefa.remove();
   

}

function feito(id){
   var item = document.getElementById(id);
   var icone = document.getElementById('icone_' + id);
   
   item.classList.toggle('item_feito');

   if (item.classList.contains('item_feito')){
        icone.textContent = 'check'
   } else {
        icone.textContent = 'radio_button_unchecked'
   }
}