function Saudacao({nome}){


    function gerarSaudacao(algunNome){
        return `olá, ${algunNome}, deu certo!`
    }

    return (
        <>
         {nome &&   <p>{gerarSaudacao(nome)}</p>}
        </>
    )
}

export default Saudacao;