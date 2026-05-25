const verificarContra = ( respuesta ) =>
{
	let conteo1 = 3;
  let conteo2 = 5;
	let suma1 = 0 
  let suma2 = 0;
	const listado = "CASH9";
 
	for( i = 0; i < respuesta.length; ++i ) { 
    suma1 += ( respuesta.charCodeAt( i ) * conteo1 ); 
    conteo1++;
    debugger;
  }
  
	for( i = 0; i < listado.length; ++i ) { 
    suma2 += ( listado.charCodeAt( i ) * conteo2 ); 
    conteo2++;
  }
  console.log('Valor fijo', suma2)

  
  if (suma1 == suma2 && respuesta.length == 5) {
    const alert1 = alert("Superado, sera redireccionado");
  } else {
    const alert2 = alert("La respuesta es incorrecta, intentalo de nuevo");
  }

  return suma1 === suma2
}

const respuesta = ('AAHyz') // pbpaK

const equalsString = verificarContra(respuesta)