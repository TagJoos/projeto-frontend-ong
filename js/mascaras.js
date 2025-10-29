// Espera o HTML carregar para rodar o script
document.addEventListener('DOMContentLoaded', function() {

    // Função simples para aplicar máscara
    function aplicarMascara(event, mascara) {
        let input = event.target;
        let valor = input.value.replace(/\D/g, ''); // Remove tudo que não é dígito
        let pos = 0;
        let valorFormatado = '';

        for (let i = 0; i < mascara.length; i++) {
            if (mascara[i] === '#') {
                if (valor[pos]) {
                    valorFormatado += valor[pos++];
                } else {
                    break;
                }
            } else {
                if (valor[pos]) {
                    valorFormatado += mascara[i];
                }
            }
        }
        input.value = valorFormatado;
    }

    // Seleciona os inputs pelos IDs que definimos no HTML
    const inputCPF = document.getElementById('cpf');
    const inputTelefone = document.getElementById('telefone');
    const inputCEP = document.getElementById('cep');

    // Adiciona o "ouvidor de evento" para cada input
    if (inputCPF) {
        inputCPF.addEventListener('input', (e) => aplicarMascara(e, '###.###.###-##'));
    }

    if (inputTelefone) {
        // Máscara que se adapta a 8 ou 9 dígitos no celular
        inputTelefone.addEventListener('input', (e) => {
            let valor = e.target.value.replace(/\D/g, '');
            if (valor.length > 10) {
                aplicarMascara(e, '(##) #####-####');
            } else {
                aplicarMascara(e, '(##) ####-####');
            }
        });
    }

    if (inputCEP) {
        inputCEP.addEventListener('input', (e) => aplicarMascara(e, '#####-###'));
    }
});