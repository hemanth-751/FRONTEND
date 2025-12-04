const image=document.querySelector("img")
const btn=document.querySelector("button")

btn.addEventListener('click',()=>{
    const xhr=new XMLHttpRequest()
    xhr.responseType='json'
    // console.log(xhr);
    xhr.addEventListener('load',()=>{
        // console.log(xhr);
        image.src=xhr.response.message
    })
    xhr.open('GET',"https://dog.ceo/api/breeds/image/random")
    xhr.send()
})