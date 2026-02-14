var student={"name":"Vir","age":10,"favcolor":"Blue"}
document.write("My name is "+ student.name +"<br>")
document.write("My age is  "+ student["age"] +"<br>")
document.write("My favourite color is "+ student["favcolor"] +"<br>")
document.write("----------------------------------"+"<br>")
document.write(Math.ceil(6.4)+"<br>")
document.write(Math.floor(6.4)+"<br>")
document.write(Math.sqrt(49)+"<br>")
document.write(Math.sin(0.5)+"<br>")
document.write(Math.cos(0.5)+"<br>")
document.write(Math.random()+"<br>")
document.write(Math.round(Math.random()*1000000)+"<br>")
document.write("-----------------------------"+"<br>")
function findMax()
{
    var i;
    var max=0;
    for (i = 0;i < arguments.length; i++)
    {
        if (arguments[i] > max)
        {
            max = arguments[i];
        }
    }
    return max
}

document.write(findMax(5, 34, 36, 81, 76, 11, 788, 8904, 6))