import modalHTML from './render-modal.html?raw';
import './render-modal.css';

let modal, form;

//TODO cargar usuario por id
export const showModal=()=>{
    modal?.classList.remove('hide-modal');
}

export const hideModal=()=>{
    modal?.classList.add('hide-modal');
    form?.reset();
}

/**
 * 
 * @param {HTMLDivElement} element 
 */
export const renderModal=(element)=>{
    if(modal) return;
    modal=document.createElement('div');
    modal.innerHTML=modalHTML;
    modal.className='modal-container hide-modal';

    form=modal.querySelector('form');

    modal.addEventListener('click',(event)=>{
        //console.log(event.target);
        if(event.target.className === 'modal-container'){
            hideModal();
        };
    });

    form.addEventListener('submit',(event)=>{
        event.preventDefault();
        //console.log('formulario enviado');
        const formData=new FormData(form);
        const userLike={};

        for(const [key,value] of formData){
            //console.log(iterator);
            if(key==='balance'){
                userLike[key] = +value; //este más convierte el string a un número
                continue;
            }

            if(key==='isActive'){
                userLike[key] = (value==='on')?true:false;
                continue;
            }

            userLike[key] = value
        }
        //console.log(userLike);
        //TODO guardar usuario
        hideModal();
    });

    element.append(modal);
}