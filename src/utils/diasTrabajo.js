// utils/diasTrabajo.js

// Función para formatear los dias de trabajo en español

export const formatearDiasDeTrabajo = (dias) => {
    if (!dias) return "No Info Dias";

    const diasTrabajo = [];

    if (dias.monday) diasTrabajo.push("Lun");
    if (dias.tuesday) diasTrabajo.push("Mar");
    if (dias.wednesday) diasTrabajo.push("Mié");
    if (dias.thursday) diasTrabajo.push("Jue");
    if (dias.friday) diasTrabajo.push("Vie");
    if (dias.saturday) diasTrabajo.push("Sáb");
    if (dias.sunday) diasTrabajo.push("Dom");

    if (diasTrabajo.length === 0) return "No Info";

    // Dias ordenados
    const indicesDias = {
        'Lun': 1,
        'Mar': 2,
        'Mié': 3,
        'Jue': 4,
        'Vie': 5,
        'Sáb': 6,
        'Dom': 7
    };

    const indices = diasTrabajo.map(dia => indicesDias[dia]).sort((a,b) => a - b);

    let consecutivo = true;
    for (let i = 1; i < indices.length; i++) {
        if (indices[i] !== indices[i - 1] + 1) {
            consecutivo = false
            break;
        } 
    }
    
    if (consecutivo) {
        const primerDia = Object.keys(indicesDias).find(dia => indicesDias[dia] === indices[0]);
        const ultimoDia = Object.keys(indicesDias).find(dia => indicesDias[dia] === indices[indices.length - 1]);
        return `${primerDia} - ${ultimoDia}`
    } else {
        return diasTrabajo.join(', ');
    }
};