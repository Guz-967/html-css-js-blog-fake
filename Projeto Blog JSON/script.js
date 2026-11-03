let posts = document.querySelector(".posts")

async function postar(){
    let titleField = document.querySelector("#titleField")
    let bodyField = document.querySelector("#bodyField")
    
    if(titleField.value.trim() == '' || bodyField.value.trim() == ''){
        alert("Não foi possível fazer um post, preencha todos os campos")
        return
    }
    try{
        let req = await fetch("https://jsonplaceholder.typicode.com/posts", {

            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                title: titleField.value,
                body: bodyField.value,
            })
        })
        if(!req.ok){
            throw new Error(`Erro HTTP: ${req.status}`)
        }
        let response = await req.json()

        alert(`Post enviado! ${response.id}`)
        titleField.value = ""
        bodyField.value = "" 
        }
    catch(error){
        alert(`Não foi possível realizar a operação, ${error.message}`)
    }
}


async function exibirPosts(){
    posts.innerHTML = "Carregando..."
    try{
        let req = await fetch('https://jsonplaceholder.typicode.com/posts')
        
        if(!req.ok){
            throw new Error(`Erro HTTP: ${req.status}`)
        }

        let response = await req.json()
        montarBlog(response)
    }
    catch(error){
        posts.innerHTML = "Não foi possível carregar os posts"
        console.log(`Erro ao buscar os posts, erro: ${error}`)
    }
}

function montarBlog(list){
    posts.innerHTML = ""

    if(list.length == 0){
        posts.innerHTML = "Não há posts para serem carregados"
        return
    }
    let postsExibidos = ""

    for(let post of list){
        postsExibidos += `<h2>${post.title}</h2> <p>${post.body}</p> <hr>`
    }
    posts.innerHTML = postsExibidos
}
document.querySelector("#insertButton").addEventListener('click', postar)
document.querySelector("#postButton").addEventListener('click', exibirPosts)