"use strict";

let students = [];

window.onload = () => {
    const savedStudents = localStorage.getItem("students"); //Con window.onload llamamos desde el navegador los datos que guardamos en el local storage.
    if (savedStudents) {
        students = JSON.parse(savedStudents); //Si hay datos en el local storage, le damos parse para convertir la cadena de texto en un array de objetos y lo asignamos a la variable students.
        displayStudents(); //Mostramos a los estudiantes guardados.
        updateAverage(); //Mostramos el promedio guardado.
    }
};

//Función para agregar un estudiante.
const addStudent = () => {
    const name = document.getElementById("nameInput").value.trim();


    if(name === "" || !isNaN(name)) {
        alert("Debes ingresar un nombre válido.");
        return;
    } // Validación del nombre. isNaN nos ayuda a verificar que no sea un número (is not a number), si es un número, la condición se cumple y muestra la alerta.
    
    const grade = parseFloat(document.getElementById("gradeInput").value.trim()); //parseFloat convierte el valor ingresado en un número decimal.

    if (grade < 0 || grade > 100) {
        alert("La calificación debe estar entre 0 y 100."); //Validación para un número entre 0 y 100.
        return;
    }

    const status = grade >= 70 ? "passed" : "failed"; //Operador ternario para determinar si el estudiante pasó o no.

    const student = { name, grade, status }; //Objeto estudiante.
    students.push(student); //Agregar estudiante al arreglo.
    displayStudents(); //Lamamos a la función para mostrar a los estudiantes.
    updateAverage(); //Llamamos a la función para actualizar el promedio.
    saveToLocalStorage(); //Llamamos a la función para guardar en el almacenamiento local.
    document.getElementById("nameInput").value = "";
    document.getElementById("gradeInput").value = "";


};

//Función para mostrar los estudiantes.
const displayStudents = () => {
    const list = document.getElementById("studentList"); //Obtenemos el elemento ul donde mostraremos la lista de estudiantes.
    list.innerHTML = ""; //Limpiar la lista antes de mostrar los estudiantes.

    for( let i = 0; i < students.length; i++) { //Formato de ciclo for para recorrer el array creamos una variable i que inicia en la posición 0, y luego una condición que dice que mientras i sea menor al tamaño del arreglo students, se estara ejecutando el ciclo y agregando estudiantes de 1 en 1.
        const li = document.createElement("li"); //Crear un elemento de lista.
        li.innerHTML = `<p class="${students[i].status}">${students[i].name} | ${students[i].grade} | ${students[i].status}</p>`; //En forma de parrafo llamamos a students en la posición i y ponemos . name y grade para agregar el nombre y la calificación del estudiante. Añadimos la clase status para poder aplicar los estilos depende de la condición que pusimos en el operador ternario en la función addStudent.
        
        //if (students[i].grade >= 70) {
          //  li.querySelector("p").classList.toggle("passed");
        //} else {
          //  li.querySelector("p").classList.toggle("failed");
        //} //Condición para aplicar estilos diferentes a los estudiantes que pasaron (70 o más) y los que no pasaron (menos de 70), usando querySelector seleccionamos la p dentro del li y con classlist.toggle aplicamos el estilos para cambiar los colores dependiendo de la condición.
        
        list.appendChild(li); //Agregamos el elemento li a la lista ul con appendChild.
    }
};


//Función para actualizar el promedio.
const updateAverage= () => {
    if (students.length == 0) {
        document.getElementById("averageDisplay").textContent = "Average Grade:"; //Si no hay estudiantes, no mostramos nada en el promedio.
        return; //Si no hay estudiantes, salimos de la función.
    }

    let total = 0; //Iniciamos el total en 0.
    for ( let i = 0; i < students.length; i++) { //Recorremos el array de estudiantes.
        total = total + students[i].grade; //Vamos acumulando el total de la suma de todas las calificaciones que hay en el array.
    }

    let average = total / students.length; //Calculamos el promedio dividiendo el total entre el número total de students.
    document.getElementById("averageDisplay").textContent = `Average Grade: ${average.toFixed(1)}`; //getElemtById para mostrar el promedio con el id de averageDisplay
};

//Función para guardar en el almacenamiento local.
const saveToLocalStorage = () => {
    localStorage.setItem("students", JSON.stringify(students)); //Usamos localStorage.setItem para guardar el arreglo students en el almacenamiento local. Usamos JSON.stringify para convertir el array en una cadena de texto.
};

const resetAll = () => {
    //const ok = confirm("¿Estás seguro de que deseas reiniciar todos los datos?"); //Confirmación para reiniciar los datos.
    //if (!ok) return;

    students = []; //Reiniciamos el arreglo de estudiantes.
    localStorage.removeItem("students"); //Eliminamos los datos del almacenamiento local.
    displayStudents(); //Mostramos la lista vacía.
    updateAverage(); //Actualizamos el promedio.
}

const seedDemo = () => { //Función para agregar datos de demostración.
    students = [ //Hacemos un nuevo array de objetos con datos de ejemplo.
        { name: "Hector", grade: 85, status: "passed" },
        { name: "Camila", grade:  60, status: "failed" },
        { name: "Leonardo", grade: 72, status: "passed" },
    ];

    displayStudents(); //Mostramos los estudiantes de demostración.
    updateAverage(); //Actualizamos el promedio.
    saveToLocalStorage(); //Guardamos los datos en el almacenamiento local.
}