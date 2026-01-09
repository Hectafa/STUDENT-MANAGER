"use strict";

let students = [];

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

    const student = { name, grade }; //Objeto estudiante.
    students.push(student); //Agregar estudiante al arreglo.
    displayStudents(); //Lamamos a la función para mostrar a los estudiantes.
    updateAverage(); //Llamamos a la función para actualizar el promedio.
    saveToLocalStorage(); //Llamamos a la función para guardar en el almacenamiento local.


};

//Función para mostrar los estudiantes.
const displayStudents = () => {
    const list = document.getElementById("studentList"); //Obtenemos el elemento ul donde mostraremos la lista de estudiantes.
    list.innerHTML = ""; //Limpiar la lista antes de mostrar los estudiantes.

    for( let i = 0; i < students.length; i++) { //Formato de ciclo for para recorrer el array creamos una variable i que inicia en la posición 0, y luego una condición que dice que mientras i sea menor al tamaño del arreglo students, se estara ejecutando el ciclo y agregando estudiantes de 1 en 1.
        const li = document.createElement("li"); //Crear un elemento de lista.
        li.innerHTML = `<p>${students[i].name} - ${students[i].grade}</p>`; //En forma de parrafo llamamos a students en la posición i y ponemos . name y grade para agregar el nombre y la calificación del estudiante.
        list.appendChild(li); //Agregamos el elemento li a la lista ul con appendChild.
    }
};


//Función para actualizar el promedio.
const updateAverage= () => {
    if (students.length == 0) {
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
    localStorage.setItem("students", JSON.stringify(students)); //Usamos localStorage.setItem para guardar el arreglo students en el almacenamiento local. Usamos JSON.stringify para convertir el arreglo en una cadena de texto.
};