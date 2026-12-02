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