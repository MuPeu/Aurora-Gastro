import illustration from '../../assets/images/illustration-main.svg'

export const Main = () => {
    return(
        <main>
            <div>
                <h1>A <span>melhor experiência</span> gastronômica da cidade</h1>
                <p>Pratos frescos, preparados com ingredientes selecionados e finalizados com o toque especial do nosso chef, garantindo sabor e qualidade em cada mordida.</p>
                <div>
                    <a href="">Peça agora</a>
                    <a href="">Saiba mais</a>
                </div>
            </div>
            <img src={illustration} alt="" />
        </main>
    )
}