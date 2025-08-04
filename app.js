 var num1 = parseFloat( prompt("enter first value"))
 var operator = prompt("enter operator")
 var num2 = parseFloat(prompt("enter second value for operation"))

 if(operator === "+"){
   result =  num1+num2
 }
 else if(operator === "-"){
    result = num1-num2
 }
 else if(operator === "*"){
 result = num1*num2
 }
 else if(operator === "**"){
  result = num1**num2
 }
 else if(operator === "%"){
  result = num1%num2
 }
 if(operator === "/"){
   result = num1/num2
 }

alert(result)
 document.writeln("<h1 style='background-color: greenyellow;color: black;font-weight: bold;display: block;margin:5rem auto;padding: 1rem;border-radius: 2rem;width: fit-content;font-size: 3rem;font-family:Arial;border:5px solid #000;'>The final result is " + result+"</h1>")