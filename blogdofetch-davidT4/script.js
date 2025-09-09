
let t = document.getElementsByTagName("h1")[0];
let carregando = document.getElementById("loading");
let container = document.getElementById("container-posts");

let body = document.body;

const url = "https://jsonplaceholder.typicode.com/posts"

async function pegaPosts() {
    const response = await fetch(url)
    console.log(response);

    const data = await response.json()
    console.log(data)

    carregando.classList.add("esconder")

    data.map((post)=>{
        const titulo = document.createElement("h2");
        const texto = document.createElement("p");
        const link = document.createElement("a");
        const div = document.createElement("div");

        titulo.innerText = post.title;
        texto.innerText = post.body;
        link.innerText = "Ler post";
        link.setAttribute("href", `./post.html?id=${post.id}`);

        div.appendChild(titulo);
        div.appendChild(texto);
        div.appendChild(link);

        container.appendChild(div)

        
    })
}

//criar a variavel que armazena o nosso id pelo URLSearchParams
const buscarParametro = new URLSearchParams(window.location.search);

const postId = buscarParametro.get("id");

//Agora postId contem o id do nosso post
if(!postId){
    pegaPosts()
}else{
    pegaUmPosts(postId)
}

const postcontainer = document.getElementById("post-container")
const containerComentarios = document.getElementById("comments-container")

async function pegaUmPosts(id){
    const [conteudoPost, comentarioPost] = await Promise.all([
        fetch(`${url}/${id}`),
        fetch(`${url}/${id}/comments`)
    ])
    const dataPost = await conteudoPost.json()
    console.log(dataPost)
    const titulo = document.createElement("h1")
    titulo.innerText = dataPost.title
    postcontainer.appendChild(titulo)

    const texto = document.createElement("p")
    texto.innerText = dataPost.body
    postcontainer.appendChild(texto)
    
    const dataComments = await comentarioPost.json()
    dataComments.map((comment)=>{
        const autor = document.createElement("h3")
        autor.innerText = comment.email
        containerComentarios.appendChild(autor)
        const textComment = document.createElement("p")
        textComment.innerText = comment.body
        containerComentarios.appendChild(textComment)
    })
}