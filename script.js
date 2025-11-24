const alimento = document.querySelector("#alimento");
const qtd = document.querySelector("#quantidade");
const add = document.querySelector("#add");
const lista = document.querySelector("#lista");
const total = document.querySelector("#total");
const erro = document.querySelector(".erro");

const precos = {
    Pizza: 5,
    Suco: 7,
    Sushi: 12,
    Hambúrguer: 6,
    BatataFrita: 4
};

add.addEventListener("click", () => {
    erro.textContent = "";

    if (!alimento.value) {
        erro.textContent = "Escolha um alimento!";
        return;
    }

    const valor = precos[alimento.value] * qtd.value;

    const li = document.createElement("li");
    li.dataset.valor = valor;
    li.innerHTML = `${alimento.value} - R$${valor} <button>Remover</button>`;

    li.querySelector("button").onclick = () => {
        li.remove();
        somar();
        destaque();
    };

    lista.appendChild(li);
    somar();
    destaque();
});

function somar() {
    let s = 0;
    lista.querySelectorAll("li").forEach(i => s += Number(i.dataset.valor));
    total.textContent = "Total: R$" + s.toFixed(2);
}

function destaque() {
    lista.querySelectorAll("li").forEach(i => i.classList.remove("destaque"));
    const itens = [...lista.querySelectorAll("li")];
    if (itens.length === 0) return;
    const maior = itens.reduce((a, b) => Number(b.dataset.valor) > Number(a.dataset.valor) ? b : a);
    maior.classList.add("destaque");
}