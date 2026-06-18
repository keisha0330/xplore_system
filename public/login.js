const loginform = document.getElementById('login-form');
loginform.addEventListener('submit', async (event)=>{
    event.preventDefault();


const email = document.getElementById('email').value.trim();
const password = document.getElementById('password').value.trim();

if (email=="" || password=="") {

    alert('please fill all the fields');
    return;
} 
try {
    
    const response = await fetch('/login',{
        method:'POST',
        headers:{
        'content-type':'application/json',    

        },
        body:JSON.stringify({
            email: email,
            password: password   
       

        })
    });

    const result = await response.json();
    if (response.ok){
        // alert('login successfull');
        alert(result.message);
        setTimeout(() => {
            window.location.href = '/dashboard';
          }, 2000);
    } else{
        // alert('login failed');
        // alert(result.error, error);
        console.log(result.error)
    }
    
} catch (error) {
    alert('an uknown error occurred');
    console.log(error)
}
   
});



// const result = await response.json();
// if (response.ok){
//     // alert('login successfull');
//     alert(result.message);
//     setTimeout(() => {
//         window.location.href = '/dashboard';
//       }, 2000);
// } else{
//     // alert('login failed');
//     // alert(result.error, error);
//     console.log(result.error)
// }

// } catch (error) {
// alert('an uknown error occurred');
// console.log(error)
// }

// });