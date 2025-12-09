function marcarItemAtivoAutomaticamente() {
    const mapeamentoPaginas = {
        'Home': 0, 
        'Grade': 1, 
        'Biblioteca': 2, 
        'Calendario': 3,
        'Cursos': 4, 
        'Aluno': 5, 
        'Suporte': 6 
    };
    
    const classeBody = document.body.className;
    const todosItens = document.querySelectorAll('.menu-item');
    
    todosItens.forEach(item => {
        item.style.backgroundColor = 'transparent';
    });
    
    if (mapeamentoPaginas.hasOwnProperty(classeBody)) {
        const indiceItem = mapeamentoPaginas[classeBody];
        if (todosItens[indiceItem]) {
            todosItens[indiceItem].style.backgroundColor = '#00A9E0';
        }
    }
}

function marcarAtivo(elementoClicado) {
    const todosItens = document.querySelectorAll('.menu-item');
    
    todosItens.forEach(item => {
        item.style.backgroundColor = 'transparent'; 
    });

    elementoClicado.style.backgroundColor = '#00A9E0';
}

document.addEventListener('DOMContentLoaded', marcarItemAtivoAutomaticamente);