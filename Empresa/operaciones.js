const sueldo=document.getElementById("sueldo") // mandar llamar a los numeros
const meses=document.getElementById("meses")
const total= document.getElementById("aguinaldo") // lo de verde tiene que ser igual a lo del index
const nombre= document.getElementById("nombre")
const boton=document.getElementById("calcular")

function aguinaldo() 
{
  const s = parseFloat(sueldo.value) // convertir a número
  const m = parseInt(meses.value)
  total.innerHTML=""
  if (m>12)
  {
    const años=Math.trunc(m/12)
    const mesessobrantes= m%12
    let añosextra=años*2000
    if(añosextra>10000)
    {
      añosextra=10000
    }
    const extrameses=mesessobrantes*100
    const agui=añosextra+extrameses
    const totalpagar=s+agui
    
    total.innerHTML ="Empleado "+nombre.value+" el total de tu aguinaldo es: $"+agui+" y el total a pagar es: $"+ totalpagar
  }

  else 
  {
    const extrameses=m*100
    const totalpagar=s+extrameses

    total.innerHTML="Empleado "+nombre.value+" el total de tu aguinaldo es: $"+extrameses+" y el total a pagar es: $"+totalpagar
  }
}

boton.addEventListener("click", aguinaldo)  
