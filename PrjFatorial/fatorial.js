function fatorial(){

    var x = eval(meuform.text.value);
    var fat = 1;
    while(x > 1){
        fat = fat * x;
        x--;
    }
    meuform.resultado.value = fat;
}

function limpar(){
    meuform.text.value = "";
    meuform.resultado.value = "";
}