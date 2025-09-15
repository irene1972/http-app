/**
 * returns {Promise<Object>} quote information
 */
const fetchImage=async()=>{
    const res=await fetch('https://dog.ceo/api/breeds/image/random');
    //console.log(res);
    const data=await res.json();
    //console.log(data);
    //console.log(data.message);
    return data;
}

/**
 * 
 * @param {HTMLDivElement} element 
 */
export const BreakingbadApp=async(element)=>{
    //console.log('hola mundo');
    document.querySelector('#app-title').innerHTML='Breakingbad App';
    element.innerHTML='Loading...';

    //const quote=await fetchQuote();
    //element.innerHTML='Tenemos data';
    await fetchImage();
    //console.log('respuesta de fetchImage():',fetchImage());
    const messageLabel=document.createElement('blockquote');
    const statusLabel=document.createElement('h3');
    const nextImgButton=document.createElement('button');

    nextImgButton.innerHTML='Next Image';

    const renderImage=(data)=>{
        //console.log('data:',data);
        messageLabel.innerHTML=data.message;
        statusLabel.innerHTML=data.status;
        
        element.replaceChildren(messageLabel,statusLabel,nextImgButton);
    }

    //Añadir listener
    nextImgButton.addEventListener('click',async()=>{
        element.innerHTML='Loading...';
        const dataResp=await fetchImage();
        renderImage(dataResp);
    });

    fetchImage()
        .then(data=>renderImage(data));
        //.then(renderImage);

        

};