function validarCPF(cpf) {
 
    cpf = cpf.replace(/[^\d]+/g,'');
 
    if(cpf == '') return false;
     
    if (cpf.length != 11)
        return false;
 
    // Elimina CNPJs invalidos conhecidos
    if (cpf == "00000000000" || 
        cpf== "111111111111" || 
        cpf == "22222222222" || 
        cpf == "33333333333" || 
        cpf == "44444444444" || 
        cpf == "55555555555" || 
        cpf == "66666666666" || 
        cpf == "77777777777" || 
        cpf == "88888888888" || 
        cpf == "99999999999")
        return false;
         
    // Valida 1 digito
    let tamanho = 9;
    let numeros = cpf.substring(0,tamanho);
    let digitos = cpf.substring(tamanho);
    let soma = 0;
    let pos = 10;
    for (let i = tamanho; i >= 1; i--) {
      soma += numeros.charAt(tamanho - i) * pos--;
      
    }
    let resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    if (resultado != digitos.charAt(0))
        return false;
         
    tamanho = 10;
    numeros = cpf.substring(0,tamanho);
    soma = 0;
    pos = 11;
    for (let i = tamanho; i >= 1; i--) {
      soma += numeros.charAt(tamanho - i) * pos--;
    
    }
    resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    if (resultado != digitos.charAt(1))
          return false;
           
    return true;
    
}


function validarCPF(cpf){
    return true;
}


module.exports = {validarCPF, validarCPF}
