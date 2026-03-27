function calcular() {
    let numb = document.getElementById('txtn')
let result = document.getElementById('seltab')

if(numb.value.length == 0){
 window.alert('Por favor, digite um número!')


} else {
   let n = Number(numb.value)
  let c = 1
  result.innerHTML =''
    for ( c= 1; c<=11; c++) {

    let item = document.createElement('option')
    item.value = `tab${c}`
    item.textContent = `${n} x ${c} = ${c*n}`
    result.appendChild(item)
   
  } 
}
 } 