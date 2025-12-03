const nome = prompt ("Digite seu nome:")
const ano = 2025
const anonascimento = prompt ("Digite seu ano de nascimento:")
if (isNaN(anonascimento)) {
    alert('Digite um ano de nascimento válido')
}
else {
    alert(`Olá, seu nome é ${nome} e você tem ${ano - anonascimento} anos. `)
}
