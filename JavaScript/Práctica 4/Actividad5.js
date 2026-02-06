function validarFormulario(event, elemento) {
    let e = event || window.event;
    
    let codigo = e.keyCode || e.charCode;

    if (codigo < 48 || codigo > 57) {
        return false;
    }
    
    return true;
}

/*
FUNCIÓN QUE SE UTILIZA EN LA ACTUALIDAD

function validarFormulario(){
    let num = document.getElementById('num');
    
    num.addEventListener('keydown', (event) => {
        let teclasPermitidas = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab', 'Delete'];
        
        if (!/[0-9]/.test(event.key) && !teclasPermitidas.includes(event.key)) {
            event.preventDefault();
        }
    });
}
*/