
let container = document.querySelector('.container') ; 
let p = document.querySelector('p') ; 
let inpCalc = document.querySelectorAll('.inpCalc input') ;
let btn = document.getElementById('btn') ; 
let h3 = document.querySelector('h3') ; 
let inpReses = document.getElementById('ResForm') ;
let inpRes = document.querySelectorAll('#ResForm div input') ;  

let loader = document.getElementById('loader') ;

p.className = 'hidden'  ; 
 
 function info(){ 
       
    if (inpCalc[0].value !== ''  &&  inpCalc[1].value !== ''  &&inpCalc[2].value !== ''  && inpCalc[3].value !== '') { 
        p.className = 'hidden'  ; 
        let value1  = Number(inpCalc[0].value / inpCalc[1].value ) ; 
        let value2 = Number(value1 + inpCalc[2].value) ; 
        let value3 = Number(value2 / inpCalc[3].value)  ;
        
        // remove values from inputs
        for (let i = 0; i < 4; i++) {
            inpCalc[i].value = ''      
        
        } 
        // h3
        h3.removeAttribute('class') ;
        // inp Reses 
        inpReses.removeAttribute('class') ;      
        
        // loop on inpRus
        for (let i = 0; i < 3; i++) {
            if ( i === 0) {
                inpRes[i].value = value1 ;  
                inpRes[i].style.fontWeight = '500' ; 
            }
            else if(i === 1){
                 inpRes[i].value = value2 ;
                 inpRes[i].style.fontWeight = '500' ; 
            }
            else{
                 inpRes[i].value = value3 ;
                 inpRes[i].style.fontWeight = '500' ; 
            }        
        }  
    }  
    else{   

        loader.style.display = 'block'
        loader.style.animationPlayState = 'running'   ;   
        h3.className = 'hidden' ;
        inpReses.className = 'hidden' ;
        setTimeout(() => {
            getError(p , h3) ;  
            loader.style.display = 'none' ;
        }, 10000 ) ;      
         
        
    } 

}

// if there is a Error 

function getError(p , h3){
     p.removeAttribute('class') ; 
     h3.className = 'hidden' ;
     inpReses.className = 'hidden' ;
   }





btn.addEventListener('click' , info)






















































































































































































































































































































































































































































