const estudiantes = [
    { nombre: "Ana", notas: [3.5, 4.0, 3.8], proyectoEntregado: true },
    { nombre: "Luis", notas: [2.8, 3.0, 2.5], proyectoEntregado: false },
    { nombre: "María", notas: [4.5, 4.2, 4.8], proyectoEntregado: true },
    { nombre: "Carlos", notas: [3.0, 3.1, 2.9], proyectoEntregado: false },
    { nombre: "Sofía", notas: [4.0, 3.9, 4.1], proyectoEntregado: true },
    { nombre: "Diego", notas: [2.0, 2.5, 2.8], proyectoEntregado: false },
    { nombre: "Valentina", notas: [4.8, 4.9, 5.0], proyectoEntregado: true },
    { nombre: "Andrés", notas: [3.2, 3.5, 3.4], proyectoEntregado: true },
    { nombre: "Camila", notas: [3.0, 2.7, 3.1], proyectoEntregado: false },
    { nombre: "Mateo", notas: [4.1, 4.3, 4.2], proyectoEntregado: true },
    { nombre: "Juliana", notas: [2.9, 2.8, 3.0], proyectoEntregado: false },
    { nombre: "Felipe", notas: [3.7, 3.6, 3.8], proyectoEntregado: true },
    { nombre: "Isabela", notas: [4.4, 4.6, 4.7], proyectoEntregado: true },
    { nombre: "Samuel", notas: [3.3, 3.1, 3.2], proyectoEntregado: false },
    { nombre: "Laura", notas: [2.5, 2.9, 2.7], proyectoEntregado: false },
    { nombre: "Tomás", notas: [4.2, 3.9, 4.4], proyectoEntregado: true },
    { nombre: "Natalia", notas: [3.0, 3.2, 3.1], proyectoEntregado: true },
    { nombre: "Esteban", notas: [4.0, 4.1, 4.2], proyectoEntregado: true },
    { nombre: "Daniela", notas: [2.3, 2.8, 2.6], proyectoEntregado: false },
    { nombre: "Julián", notas: [3.4, 3.6, 3.5], proyectoEntregado: true },
    { nombre: "Lucía", notas: [4.8, 4.9, 4.7], proyectoEntregado: true },
    { nombre: "Sebastián", notas: [3.9, 4.0, 3.8], proyectoEntregado: true },
    { nombre: "Carolina", notas: [2.7, 2.9, 3.0], proyectoEntregado: false },
    { nombre: "Pedro", notas: [3.5, 3.7, 3.6], proyectoEntregado: true },
    { nombre: "Martina", notas: [4.1, 4.3, 4.0], proyectoEntregado: true },
    { nombre: "Gabriel", notas: [2.6, 2.5, 2.9], proyectoEntregado: false },
    { nombre: "Sara", notas: [4.0, 3.9, 4.1], proyectoEntregado: true },
    { nombre: "Nicolás", notas: [3.1, 3.2, 3.3], proyectoEntregado: true },
    { nombre: "Elena", notas: [4.5, 4.7, 4.6], proyectoEntregado: true },
    { nombre: "Pablo", notas: [2.4, 2.8, 2.7], proyectoEntregado: false }
];

/*1. Calcular el promedio de notas de cada estudiante usando una función flecha y 
agregarlo como una nueva propiedad dentro del objeto.*/
const calcularPromedio = (estudiante) => {

    const sumaNotas = estudiante.notas.reduce((acumulador, nota) => acumulador + nota, 0);

    const promedio = sumaNotas / estudiante.notas.length;

    return{
        ...estudiante,
        promedio: parseFloat(promedio.toFixed(1))
    };
};

const estudianteConPromedio = estudiantes.map(calcularPromedio);

const formatearSalida = (estudiante) => 
    `${estudiante.nombre} - Promedio: ${estudiante.promedio.toFixed(1)}`;

console.log("--- Promedio de Estudiantes ---");
estudianteConPromedio.slice(0, 4).forEach(est => console.log(formatearSalida(est)));

console.log("\n--- Todos Los Estudiantes ---");
estudianteConPromedio.forEach(est => console.log(formatearSalida(est)));


/*2. Filtrar los estudiantes que aprobaron (promedio mayor o igual a 3.0)*/

const aprobadoCheck = (estudiante) => estudiante.promedio >= 3.0;

const estudiantesAprobados = estudianteConPromedio.filter(aprobadoCheck);

const formatearSalida1 = (estudiante) => 
    `${estudiante.nombre}`;

console.log("\n--- Estudiantes Aprobados ---");
estudiantesAprobados.forEach(est => console.log (formatearSalida1(est)));

/* 3. Buscar con 
.find() a un estudiante específico por nombre y mostrar su 
información*/

const buscarEstudiante = estudianteConPromedio.find(estudiante => estudiante.nombre === "María");
if (buscarEstudiante) {
    console.log(`\nEstudiante Encontrado: ${buscarEstudiante.nombre}(Promedio:${buscarEstudiante.promedio.toFixed(1)})`);
} else {
    console.log("El estudinate no se pudo encontrar");
    
}

/*4. Verificar con 
.some() si al menos un estudiante aún no ha entregado su 
proyecto final.*/

console.log("\n Verificacion de si al menos alguien no ha entreado su proyecto final");

const proyectoPendiente = estudianteConPromedio.some(estudiante => estudiante.proyectoEntregado === false);

if (proyectoPendiente) {
    console.log("¿Alguien no ha entregado el proyecto? -- " , proyectoPendiente);
} else {
    console.log("No, todos los estudiantes han entregado su proyecto final.");
}

/*5. Crear una función 
procesarEstudiantes(estudiantes, callback) que reciba el listado y 
ejecute una función callback con los resultados (por ejemplo, mostrar los 
aprobados o el mensaje final).*/

const procesarEstudiantes = (estudiantes, callback) => {
    const estudiantesConPromedio = estudiantes.map(calcularPromedio);
    const estudiantesAprobados = estudiantesConPromedio.filter(estudiante => estudiante.promedio >= 3.0);
    callback(estudiantesAprobados);
};

const mostrarAprobados = (aprobados) => {
    console.log(`\nProcesacmiento Completado ✅`);
    console.log(`Total de estudiantes procesados: ${aprobados.length}`);

        /*6. Usar desestructuración para extraer el nombre y promedio de cada estudiante 
        al mostrar los resultados.*/
    console.log("\n--- Usando desestruturacion ---");
    aprobados.forEach(est => {
    const { nombre, promedio } = est; 
    console.log(` ${nombre} (Promedio: ${promedio.toFixed(1)})`);
    })
};

procesarEstudiantes(estudiantes, mostrarAprobados);

