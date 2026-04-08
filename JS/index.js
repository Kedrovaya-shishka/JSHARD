document.body.childNodes[1]
document.body.children[1]
document.body.lastElementChild.lastElementChild
//1
let table = document.getElementById('age-table')
//2
document.querySelectorAll('#age-table label')
//3
table.getElementsByTagName('td')[0]
//4
let form = document.getElementsByName('search')[0]
//5
form.getElementsByTagName('input')[0]
//6
let inputs = form.querySelectorAll('input')
inputs[inputs.length-1]