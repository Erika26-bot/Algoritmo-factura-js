function mostrar (){
        rs = document.getElementById("rs").value
        nfac = document.getElementById("nfac").value
        fecha = document.getElementById("fecha").value
        ide = document.getElementById("ide").value
        nom = document.getElementById("nom").value
        dire = document.getElementById("dire").value
        tel = document.getElementById("tel").value
        vunit = document.getElementById("vunit").value
        cant = document.getElementById("cant").value
        product = document.getElementById("product").value
        subtotal = vunit * cant 
        iva = subtotal * 0.19 
        total = subtotal + iva 


    alert (
    "\n razon social:" + rs +
    "\n # factura: " + nfac + "fecha:" + fecha +
    "\n xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" + 
    "\n xxxxxxxxxxx Datos del cliente xxxxxxxxxxx" +
    "\n xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" +       
    "\n id: " + ide + 
    "\n cliente: " + nom +
    "\n direccion: " + dire + 
    "\n telefono: " + tel +
    "\n xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" + 
    "\n xxxxxxxxxxx Datos del producto xxxxxxxxxx" +
    "\n xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" +
    "\n producto: " + product +
    "\n cantidad: " + cant + 
    "\n valor unitario: $ " + vunit +
    "\n iva: $ " + iva +
    "\n subtotal: $" + subtotal + 
    "\n xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" +
    "\n total: $" + total + " pesos " +
    "\n xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx")


 }
