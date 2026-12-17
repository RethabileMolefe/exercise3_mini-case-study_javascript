let loginForm = document.getElementById("loginForm");
let usernameInput = document.getElementById('uname');
let passwordInput = document.getElementById('pwd');
let errorModal = document.querySelector('.modal');

//Error Modal//
function ShowErrorModal() {
  if(errorModal){
    errorModal.classList.add('show')
    errorModal.style.display = 'flex'
  }
}

function dismissModal(){
  if(errorModal){
    errorModal.classList.remove('show')
    errorModal.style.display = 'none'
  }
  return false
}
//Login form validation//
function validateLogin(event){
  if(event) event.preventDefault()
  if (!usernameInput || !passwordInput)
    return false

  let user = usernameInput.value.trim()
  let pass = passwordInput.value.trim()

  //Authentication handling//
  if(user === 'admin' && pass === 'mobiWASH2026'){
  window.location.href = 'index.html'
  return false
  }else{
  ShowErrorModal()
  return false
  }
}

loginForm.addEventListener('submit',function(event){
  event.preventDefault()
  validateLogin()
})

//Navigation Toggle//
function toggleNav(){
  let side = document.querySelector('.nav-sidebar')
  let btn = document.querySelector('.btn-toggle-nav')
  if(side)side.classList.toggle('open')
  if(btn)btn.classList.toggle('rotated')
  
}

