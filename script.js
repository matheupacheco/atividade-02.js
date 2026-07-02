function aplicarDesconto(){

    let valor = 1000;

    let cupom = prompt(
`Digite o código promocional:

DESC1 - 5%
DESC2 - 10%
DESC3 - 15%
DESC4 - 20%
DESC5 - 25%`
    );

    if(cupom == null){
        return;
    }

    cupom = cupom.toUpperCase();

    let desconto = 0;
    let mensagem = "";

    switch(cupom){

        case "DESC1":
            desconto = 5;
            mensagem = "5% de desconto";
            break;

        case "DESC2":
            desconto = 10;
            mensagem = "10% de desconto";
            break;

        case "DESC3":
            desconto = 15;
            mensagem = "15% de desconto";
            break;

        case "DESC4":
            desconto = 20;
            mensagem = "20% de desconto";
            break;

        case "DESC5":
            desconto = 25;
            mensagem = "25% de desconto";
            break;

        default:
            document.getElementById("resultado").innerHTML =
            "<p style='color:red'>Erro! Cupom inválido.</p>";
            return;
    }

    let valorFinal = valor - (valor * desconto / 100);

    document.getElementById("resultado").innerHTML = `
        <h3>${mensagem}</h3>
        <p>Valor original: <strong>R$ ${valor.toFixed(2)}</strong></p>
        <p>Valor com desconto: <strong>R$ ${valorFinal.toFixed(2)}</strong></p>
    `;
}