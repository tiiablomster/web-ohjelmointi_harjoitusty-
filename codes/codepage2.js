let nappi=document.querySelector('button');
nappi.addEventListener('click', getIm);

async function getIm(){
    let img=document.querySelector('#kettukuva');
    let response=await fetch('https://randomfox.ca/floof/');
    let data=await response.json();
    img.src=(data.image)
    
}