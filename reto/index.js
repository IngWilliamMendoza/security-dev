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
    console.log('unicode respuesta', respuesta.charCodeAt( i ))
    console.log('suma1', suma1)
    
  }
  
  console.log('SIGUIENTE ITERACION')
  
	for( i = 0; i < listado.length; ++i ) { 
    suma2 += ( listado.charCodeAt( i ) * conteo2 ); 
    conteo2++;
    console.log('unicode listado', listado.charCodeAt( i ))
    console.log('suma2', suma2)
  }

  
	(suma1 == suma2&& respuesta.length==5) ? 
    alert("Superado, sera redireccionado") : 
  alert( "La respuesta es incorrecta, intentalo de nuevo" );
  
  console.log('totales', suma1, suma2)
  return suma1 === suma2
  
  
}

const respuesta = ('aaaa1') // pbpaK

const equalsString = verificarContra(respuesta)
console.log(equalsString)