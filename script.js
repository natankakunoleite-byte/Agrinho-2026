let fase = 1;
let pontos = 0;

const img = document.getElementById("imagem");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const botoes = document.getElementById("botoes");
const pontosTela = document.getElementById("pontos");
const final = document.getElementById("final");

function atualizarPontos(){
pontosTela.innerText = pontos;
}

function escolher(opcao){

if(fase===1){

if(opcao===1){

pontos+=10;

img.src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200";

titulo.innerText="Boa escolha!";
texto.innerText="A água foi preservada. Agora a floresta está ameaçada.";

}
else{

pontos-=5;

img.src="https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200";

titulo.innerText="Problema!";
texto.innerText="A seca piorou na fazenda.";

}

fase=2;

botoes.innerHTML=`

<button onclick="escolher(3)">
🌳 Plantar Árvores
</button>

<button onclick="escolher(4)">
🔥 Queimar Vegetação
</button>

`;

}

else if(fase===2){

if(opcao===3){

pontos+=10;

img.src="https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1200";

titulo.innerText="Excelente!";
texto.innerText="As árvores melhoraram o clima da região.";

}
else{

pontos-=5;

img.src="https://images.unsplash.com/photo-1511497584788-876760111969?w=1200";

titulo.innerText="Que pena!";
texto.innerText="O solo ficou degradado.";

}

fase=3;

botoes.innerHTML=`

<button onclick="escolher(5)">
♻️ Reciclar Lixo
</button>

<button onclick="escolher(6)">
🗑️ Jogar no Rio
</button>

`;

}

else if(fase===3){

if(opcao===5){

pontos+=10;

img.src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200";

titulo.innerText="Cidade Limpa!";
texto.innerText="A reciclagem ajudou toda a comunidade.";

}
else{

pontos-=5;

img.src="https://images.unsplash.com/photo-1621451537084-482c73073a0f?w=1200";

titulo.innerText="Poluição!";
texto.innerText="Os rios foram contaminados.";

}

fase=4;

botoes.innerHTML=`

<button onclick="escolher(7)">
☀️ Instalar Energia Solar
</button>

<button onclick="escolher(8)">
⛽ Usar Combustível Poluente
</button>

`;

}

else if(fase===4){

if(opcao===7){
pontos+=10;
}
else{
pontos-=5;
}

fimJogo();
}

atualizarPontos();
}

function fimJogo(){

document.querySelector(".card").style.display="none";

if(pontos>=30){

final.innerHTML=`
🏆 HERÓI DA SUSTENTABILIDADE<br><br>
Você salvou a fazenda e se tornou um exemplo para todos!
`;

}

else if(pontos>=15){

final.innerHTML=`
🌱 AMIGO DA NATUREZA<br><br>
Você ajudou bastante, mas ainda pode melhorar.
`;

}

else{

final.innerHTML=`
⚠️ A FAZENDA PRECISA DE VOCÊ!<br><br>
Suas escolhas causaram impactos ambientais.
`;

}

}