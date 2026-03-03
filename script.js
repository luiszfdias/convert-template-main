const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");
//Cotação de valores de moeda
const USD = 5.15;
const EUR = 6.27;
const GBP = 7.09;

//Faz com que o input amount receba apenas numeros
amount.addEventListener("input", () => {
  //Regex para reconhecer aceitar números
  const hasCharacteresRegex = /\D+/g;

  //Remove todos os textos, caso tente digitar um texto, ele não irá aparecer
  amount.value = amount.value.replace(hasCharacteresRegex, "");
});

// Captura evento de submit(envio) do formulário
form.onsubmit = (e) => {
  e.preventDefault();

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$");
      break;
    case "EUR":
      convertCurrency(amount.value, EUR, "€");
      break;
    case "GBP":
      convertCurrency(amount.value, GBP, "£");
      break;
  }
};

function convertCurrency(amount, price, symbol) {
  try {
    //Atualizando o conteúdo da moeda selecionada
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;

    //Calcula total
    let total = amount * price;

    //Valor formatado
    total = formatCurrencyBRL(total).replace("R$", "");
    //Exibe o valor convertido
    result.textContent = `${total} Reais`;

    //aplica classe para exibir o footer com o resultado.
    footer.classList.add("show-result");
  } catch (error) {
    //retira o footer em caso de erro.
    footer.classList.remove("show-result");

    console.log(error);
    alert("Conversão inválida.");
  }
}

//Formata a moeda em Real.
function formatCurrencyBRL(value) {
  //necessário colocar number() para utilizar toLocaleString (conversão de moeda)
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
