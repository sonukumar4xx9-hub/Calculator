let input = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');

let string = "";

buttons.forEach(button => {
  button.addEventListener('click', (e) => {
    let value = e.target.innerHTML;

    if (value === '=') {
        string=eval(string);  //eval is inbullt function to evaluate code +,_ all
        input.value=string;
    } 
    else if (value === 'AC') {
      string = "";
      input.value = "";
    } 
    else if (value === 'DEL') {
      string = string.substring(0,string.length-1)
      input.value = string;
    } 
    else {
      string += value;
      input.value = string;
    }
  });
});

