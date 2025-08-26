
export default function Jogadores() {
    return (
        <div>

            <section className="titulo">
                <h1>Jogadores 🏐</h1>
            </section>

            <div className="grid grid-cols-3 gap-9 justify-content-center ">
                <img src="/ishikawa.png" alt="ishikawa" className="w-[400px] h-auto" />
                <img src="/ran.png" alt="ran" className="w-[400px] h-auto" />
                <img src="/nishida.png" alt="nishida" className="w-[400px] h-auto" />

                <h2 className="m-2" style={{ textAlign: "justify", width: "400px" }}>
                    Yuki Ishikawa é um jogador japonês de voleibol, conhecido por sua habilidade como ponteiro e por ser um dos principais nomes da seleção masculina do Japão. Nascido em 1995, ele se destacou ainda jovem e construiu uma carreira internacional sólida, jogando em clubes da Itália — uma das ligas mais competitivas do mundo. Reconhecido por sua técnica, velocidade e liderança, Ishikawa também é o capitão da seleção japonesa e tem sido peça fundamental na ascensão do Japão no cenário mundial do vôlei.
                </h2>

                <h2 className="m-2" style={{ textAlign: "justify", width: "400px" }}>
                    Ran Takahashi é um jogador japonês de voleibol que atua como ponteiro e é considerado uma das maiores promessas do esporte no Japão. Nascido em 2001, ganhou destaque internacional ainda jovem, impressionando com sua habilidade ofensiva, impulsão e controle de bola. Jogou na Universidade de Nippon Sport Science antes de seguir carreira profissional na Europa, incluindo passagens por clubes da Itália e Grécia. Também é integrante da seleção japonesa, onde se tornou rapidamente uma peça importante ao lado de nomes como Yuki Ishikawa.
                </h2>

                <h2 className="m-2" style={{ textAlign: "justify", width: "400px" }}>
                    Yuji Nishida é um jogador japonês de voleibol que atua como oposto e é conhecido por sua impressionante impulsão, potência nos ataques e saques potentes. Nascido em 2000, ele ganhou destaque muito jovem na V.League japonesa e rapidamente foi convocado para a seleção nacional, onde se tornou um dos principais pontuadores. Nishida também teve passagem pelo voleibol italiano e é considerado um dos pilares da nova geração do Japão, ao lado de Ran Takahashi e Yuki Ishikawa.
                </h2>
            </div>

        </div>
    );
}