export function datosTemperatura(datos) {
  var Temperaturas = [];
  for (var i = 0; i < datos.length; i++) {
    var numTemperatura = datos[i]["Valor Registrado"]
    var varTemperatura = datos[i]["Diferencia_temp"]
    Temperaturas.push({temperatura:numTemperatura,varLast:varTemperatura})
  }
  return Temperaturas
}

export function promedioTemperatura(datos){
var resultPromedio = 0;
var sumarTemperaturas = 0;
var contadorTemperaturas= 0;
for(var p = 0; p<datos.length;p++){
    if(datos[p]["temperatura"] === null){
        sumarTemperaturas +=0;
    }else{
    sumarTemperaturas += datos[p]["temperatura"]
    contadorTemperaturas ++
    }

}
if (contadorTemperaturas === 0) {
    return null;
}
resultPromedio = sumarTemperaturas / contadorTemperaturas;

return resultPromedio
}


export function altaTemperatura(datos){
    var resultadoMax = 0;
    for(var a = 0; a<datos.length;a++){
        if(!datos[a]["temperatura"]){
            resultadoMax = datos[a]["temperatura"].Math(max)
        }
    }
}