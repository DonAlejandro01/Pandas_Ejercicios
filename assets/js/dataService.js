export async function obtenerDatos(){
    const result = await fetch("./assets/data/TempPudahuel.json");

    if(!result.ok){
        throw new Error("No se pudo conseguir los datos")
    }//Si no se consiguieron los datos poner en consola error
    const datos = await result.json();//Guardar el resultado del llamado en datos

    if(!Array.isArray(datos)){
        throw new Error("El formato de datos no es valido")
    }

    return datos;


}