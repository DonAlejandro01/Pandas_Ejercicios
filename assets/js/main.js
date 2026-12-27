import { obtenerDatos } from "./dataService.js";
import { datosTemperatura,promedioTemperatura,altaTemperatura } from "./dataProcessor.js";

async function iniciarDashbords() {
    try{
        const mediciones = await obtenerDatos();
        console.log("Datos cargados correctamente");
        console.log(mediciones)
        
        const resultTemp = datosTemperatura(mediciones)
        console.log(resultTemp)

        const promedio = promedioTemperatura(resultTemp)

        if(promedio === null){
            console.log("No hay datos")
        }else{
            console.log(promedio)
        }
        const altas = altaTemperatura(resultTemp)
        if(altas === null){
            console.log("Error en la lectura")
        }else{
            console.log(altas)
        }
    }catch(error){
        console.error("Error al iniciar el dashbord",error)
    }
}

iniciarDashbords();

