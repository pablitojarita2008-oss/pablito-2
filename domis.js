var name = prompt("Ingrese su nombre")
var price = prompt("Ingrese el precio")
var cantidad = prompt("Cuantas unidades va a llevar?")
var descuento = prompt("Cuanto porcentaje tiene de descuento?")
var domicilio = 5000

if(descuento>50){
    alert("El descuento debe ser menor que 50")
} else{
var subtotal = price*cantidad
var descontado = subtotal - subtotal*descuento/100
if(subtotal<30000){
    alert(`El precio total es de ${descontado+domicilio}`)
}
else{
    alert(`El precio total es de $${subtotal} y con su descuento es $${descontado}`)
}
}

