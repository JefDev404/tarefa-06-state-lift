function SeuNome({ setNome }) {

    return (
        <div>
            <p>Qual seu nome? </p>
            <input
                type="text"
                placeholder="Digite seu nome aqui:"
                onChange={(e) => setNome(e.target.value)}
            />
        </div>
    );
}

export default SeuNome;