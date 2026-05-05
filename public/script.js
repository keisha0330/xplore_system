// function myName(){
//     alert('My Name is Adrian ')
// }

document.getElementById('tap').addEventListener("click", sayHello);


function  sayHello(){
    alert('Hello there')
}

document.getElementById('press').addEventListener("mouseover", mouseHover);


function  mouseHover(){
    alert('welcome')
}


// inputbox.addEventListener('keydown', function(event){
//     alert('a key is pressed', event.key);




// });

const inputbox = document.getElementById('input');
inputbox.addEventListener('keydown', function(event){
    if(event.key === 'Enter'){
        alert('you pressed enter key');
    }
    
 
});

