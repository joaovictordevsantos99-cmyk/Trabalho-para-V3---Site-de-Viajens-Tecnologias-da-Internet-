document.addEventListener("DOMContentLoaded", () => {
    
    const navbar = document.querySelector(".navbar");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(52, 58, 64, 0.95)";
            navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
            navbar.style.position = "fixed";
        } else {
            navbar.style.background = "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0))";
            navbar.style.boxShadow = "none";
            navbar.style.position = "absolute";
        }
    });

    const depoimentos = [
        {
            texto: '"Tive uma experiência com eles sensacional! Atendimento excelente, guias amigáveis, as programações cumpriram os prazos combinados. Recomendo muito a quem quiser uma viagem segura e divertida!"',
            imagem: "seu-caminho/patricia.jpg",
            nome: "Patrícia",
            local: "Santa Maria"
        },
        {
            texto: '"A viagem para Milão foi inesquecível. Todo o suporte da Buenas Viagens fez a diferença para que curtíssemos as férias sem nenhuma preocupação. Nota 10!"',
            imagem: "seu-caminho/rodrigo.jpg", 
            nome: "Rodrigo",
            local: "São Paulo"
        }
    ];

    let indiceAtual = 0;

    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    const reviewText = document.querySelector(".review-text");
    const avatarImg = document.querySelector(".avatar-img");
    const userNameNode = document.querySelector(".user-name");

    function atualizarDepoimento(index) {
        reviewText.style.opacity = 0;
        avatarImg.style.opacity = 0;
        userNameNode.style.opacity = 0;

        setTimeout(() => {
            reviewText.textContent = depoimentos[index].texto;
            avatarImg.src = depoimentos[index].imagem;
            avatarImg.alt = depoimentos[index].nome;
            userNameNode.innerHTML = `${depoimentos[index].nome}, <span class="user-location">${depoimentos[index].local}</span>`;
            
            reviewText.style.opacity = 1;
            avatarImg.style.opacity = 1;
            userNameNode.style.opacity = 1;
        }, 200);
    }

    prevBtn.addEventListener("click", () => {
        indiceAtual--;
        if (indiceAtual < 0) {
            indiceAtual = depoimentos.length - 1;
        }
        atualizarDepoimento(indiceAtual);
    });

    nextBtn.addEventListener("click", () => {
        indiceAtual++;
        if (indiceAtual >= depoimentos.length) {
            indiceAtual = 0;
        }
        atualizarDepoimento(indiceAtual);
    });

});