function jogar(){

    let numeroSorteado = Math.floor(Math.random() * 11);

    let chute;

    do{

        chute = Number(prompt("Digite um número de 0 a 10:"));

        if(chute === numeroSorteado){

            alert("Parabéns, você acertou!");

        }else{

            alert("Tente novamente!");

        }

    }while(chute !== numeroSorteado);

}