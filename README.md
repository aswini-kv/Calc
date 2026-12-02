# Ex.06 Design of a Standard Calculator
## Date:02/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calcutator.html

<html>
    <head>
        <title>Calculator</title>
        <link rel="stylesheet" href="calculator.css">
        <script src="calculator.js"></script>


    </head>
    <body align="center">
        
        <div class="calculator">
            <h1>Calculator</h1>
            <h2>Aswini K V [26011289]</h2>

            <div class="container">
                <input type="text" id="display" disabled>
                <br><br>
                <div class="parent">

                    
                    <div class="child"><button onclick="append('^')">^</button></div>
                    <div class="child"><button onclick="Bracket();">( )</button></div>
                    <div class="child"><button onclick="append('%')">%</button></div>
                    <div class="child"><button onclick="Clear();">AC</button></div>

                    
                    <div class="child"><button onclick="append('7')">7</button></div>
                    <div class="child"><button onclick="append('8')">8</button></div>
                    <div class="child"><button onclick="append('9')">9</button></div>
                    <div class="child"><button onclick="append('/')">/</button></div>

                    
                    <div class="child"><button onclick="append('4')">4</button></div>
                    <div class="child"><button onclick="append('5')">5</button></div>
                    <div class="child"><button onclick="append('6')">6</button></div>
                    <div class="child"><button onclick="append('*')">*</button></div>

                    
                    <div class="child"><button onclick="append('1')">1</button></div>
                    <div class="child"><button onclick="append('2')">2</button></div>
                    <div class="child"><button onclick="append('3')">3</button></div>
                    <div class="child"><button onclick="append('-')">-</button></div>

                    
                    <div class="child"><button onclick="append('0')">0</button></div>
                    <div class="child"><button onclick="append('.')">.</button></div>
                    <div class="child"><button onclick="Result();">=</button></div>
                    <div class="child"><button onclick="append('+')">+</button></div>

                </div>
            </div>
        </div>
    </body>
</html>


calculator.css

.calculator
{
text-align: center; 
}
h1, h2
{
    color: white;
    font-family: Coromant Garamond, serif;
}

body
{
    background: linear-gradient(45deg,rgb(150, 94, 181), black ,rgb(150, 94, 181), black, rgb(150, 94, 181));
    display: flex;
    justify-content: center;    
    align-items: center;
    min-height: 100vh;  
    margin: 0;
}


.container
{   
    border: 3px solid black;
    width: 16em;            
    margin: 0 auto;   
    padding: 10px;
    background: linear-gradient(45deg, blue, pink, lavender);
    border-radius: 10px;
    align-items: center;
    justify-content: center;
}
button
{
    border-radius: 50%;
    background-color: lightgray;
    border: none;
    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
}
.parent
{
    display: flex;
    flex-wrap: wrap;               
    justify-content: space-between;
    row-gap: 10px;               
}
.child
{
    flex: 0 0 25%;                
    display: flex;
    justify-content: center;
    align-items: center;
}


calcuator.js

function append(x)
{
    document.getElementById('display').value += x;
}
function Bracket()
{
   var expr = document.getElementById('display').value;
    var open = (expr.match(/\(/g) || []).length;
    var close = (expr.match(/\)/g) || []).length;
    var last = expr.slice(-1);
    if (expr === '' || '+-*/^%('.includes(last) || open === close)
        append('(');
    else
        append(')');
}
function Result()
{
    var expr = document.getElementById('display').value;
    expr = expr.replace(/\^/g, '**'); 
    document.getElementById('display').value = eval(expr);

    
}
function Clear()
{
    document.getElementById('display').value = '';
}


```

## OUTPUT:
![alt text](image.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
