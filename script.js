document.addEventListener('DOMContentLoaded', () => {

//ejercicio 3

    console.log("ejercicio 3");
    const primerH2 = document.querySelector('h2'); 
    if (primerH2) {
        console.log("Ejercicio 3:Texto del primer H2:", primerH2.textContent);
    } else {
        console.log("Ejercicio 3:no se encontro con con h2");
    }

//ejercicio 4
    const parrafosE4 = document.querySelectorAll('p'); 
    parrafosE4.forEach(parrafo => {
        parrafo.textContent = "Texto actualizado dinámicamente"; 
    });
    console.log("Ejercicio 4: Todos los <p> han sido actualizados.");
//ejercicio 5
    const primeraImagen = document.querySelector('img'); 
    if (primeraImagen) {
        primeraImagen.setAttribute('src', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKvPrvGq-VPm5OjflMLoRjKMFa7I5iiH4ErA&s');
        primeraImagen.setAttribute('alt', 'Imagen dinámica insertada con JS');
        console.log("Ejercicio 5: Atributos de <img> cambiados.");
    } else {
        console.log("No se encontro cin un img para el Ejercicio 5.");
    }

//ejercicio 6
    const itemsListaE6 = document.querySelectorAll('li'); 
    itemsListaE6.forEach(item => {
        item.classList.add('resaltado');    
        item.classList.remove('oculto'); 
    });
    console.log("Ejercicio 6: Clases actualizadas en todos los <li>.");

//ejercicio 7
    console.log("ejercicio 7");
    const listaE7 = document.getElementById('miLista'); 

    if (listaE7) {
        for (const item of listaE7.children) {
            if (item.tagName === 'LI') {
                console.log(item.textContent);
            }
        }
    } else {
        console.log("No se encontró el <ul> con id='miLista'.");
    }

  //ejercicio 8
    const divsE8 = document.querySelectorAll('div');
    const colores = ["#eb4545ff", "#8ce78cff", "#8c8cddff", "#dbdb33ff"]; 

    divsE8.forEach((div, index) => {
        const colorIndex = index % colores.length;
        div.style.backgroundColor = colores[colorIndex];
    });
    console.log("Ejercicio 8: Colores de fondo de los <div> cambiados.");

//ejercicio 9
    const nuevoParrafoE9 = document.createElement('p');
    nuevoParrafoE9.textContent = "Elemento insertado con JS (E9)"; 
    document.body.appendChild(nuevoParrafoE9);
    console.log("Ejercicio 9: Nuevo <p> agregado al body.");

 //ejercicio 10
    const primerParrafoE10 = document.querySelector('p'); 
    const nuevoH3E10 = document.createElement('h3');
    nuevoH3E10.textContent = "Título 3 Insertado Antes de P (E10)";

    if (primerParrafoE10 && primerParrafoE10.parentNode) {
        primerParrafoE10.parentNode.insertBefore(nuevoH3E10, primerParrafoE10);
        console.log("Ejercicio 10: se agrego el h3 antes de p");
    } else {
        document.body.prepend(nuevoH3E10);
        console.log(" Ejercicio 10: se agrego un h3 ,no se encontro un p.");
    }

  //ejercicio 11
    const contenedorE11 = document.querySelector('section');
    const nuevaListaE11 = document.createElement('ul');
    nuevaListaE11.id = "listaE11";

    for (let i = 1; i <= 5; i++) {
        const nuevoItem = document.createElement('li');
        nuevoItem.textContent = `Elemento ${i} (E11)`;
        nuevaListaE11.appendChild(nuevoItem);
    }

    if (contenedorE11) {
        contenedorE11.appendChild(nuevaListaE11); 
        console.log("Ejercicio 11: Nueva lista <ul> insertada en el <section>.");
    } else {
        document.body.appendChild(nuevaListaE11);
        console.log("Ejercicio 11: Nueva lista <ul> insertada en el body (no se encontró <section>).");
    }
//ejercicio 12
    const parrafoAReemplazarE12 = document.querySelector('p'); 
    const nuevoDivE12 = document.createElement('div'); 
    nuevoDivE12.textContent = "Párrafo reemplazado por DIV (E12)";
    nuevoDivE12.style.border = '1px solid black';

    if (parrafoAReemplazarE12 && parrafoAReemplazarE12.parentNode) {
        parrafoAReemplazarE12.parentNode.replaceChild(nuevoDivE12, parrafoAReemplazarE12); 
        console.log("Ejercicio 12: Primer <p> reemplazado por <div>.");
    } else {
        console.log("No se pudo reemplazar el <p> en el Ejercicio 12.");
    }
//ejercicio 13
    const parrafosE13 = document.querySelectorAll('p'); 
    const ultimoParrafoE13 = parrafosE13[parrafosE13.length - 1];

    if (ultimoParrafoE13) {
        ultimoParrafoE13.remove(); 
        console.log("Ejercicio 13: Último <p> eliminado.");
    } else {
        console.log("No hay <p> para eliminar en el Ejercicio 13.");
    }
//ejercicio 14
    const contenedorE14 = document.getElementById('contenido'); // ID: contenido debe existir

    if (contenedorE14) {
        contenedorE14.innerHTML = ''; 
        console.log("Ejercicio 14: Contenedor con id='contenido' vaciado.");
    } else {
        console.log("No se encontró el contenedor con id='contenido'.");
    }
//ejercicio 15
    const primerArticleE15 = document.querySelector('article');
    const mainE15 = document.querySelector('main');

    if (primerArticleE15 && mainE15) {
        const clonArticle = primerArticleE15.cloneNode(true); 
        clonArticle.style.border = '2px dashed red';
        mainE15.appendChild(clonArticle);
        console.log("Ejercicio 15: Primer <article> clonado y añadido a <main>.");
    } else {
        console.log("No se encontraron <article> o <main> para el Ejercicio 15.");
    }

   //ejercicio 16
    const listaE16 = document.querySelector('ul'); 

    if (listaE16 && listaE16.lastElementChild) {
        const ultimoLi = listaE16.lastElementChild; 
        listaE16.prepend(ultimoLi); 
        console.log("Ejercicio 16: Último <li> movido al inicio de la lista.");
    } else {
        console.log("No hay <ul> o <li> para el Ejercicio 16.");
    }

    // ejercicio 17
    const contenedorE17 = document.getElementById('p-container');

    if (contenedorE17) {
        const parrafosE17 = Array.from(contenedorE17.children).filter(el => el.tagName === 'P');

        parrafosE17.sort((a, b) => {
            return a.innerText.localeCompare(b.innerText);
        });

        parrafosE17.forEach(parrafo => {
            contenedorE17.appendChild(parrafo);
        });
        console.log("Ejercicio 17: Párrafos dentro de #p-container reordenados.");
    } else {
        console.log("No se encontró el contenedor con id='p-container' para el Ejercicio 17.");
    }
//ejercicio 18
    const seccionesE18 = document.querySelectorAll('section');

    seccionesE18.forEach((seccion, index) => {
        seccion.setAttribute('data-index', index + 1); 
    });
    console.log("Ejercicio 18: Atributo data-index agregado a los <section>.");
//ejercicio 19
    const divsE19 = document.querySelectorAll('div');
    const conteoDivs = divsE19.length; 

    const resultadoParrafoE19 = document.createElement('p'); 
    resultadoParrafoE19.textContent = `Resultado E19: Hay ${conteoDivs} elementos <div> en el documento.`;

    document.body.appendChild(resultadoParrafoE19);
    console.log("Ejercicio 19: Conteo de <div> mostrado dinámicamente.");

//ejercicio 20
    const listaAnidadaE20 = document.createElement('ul');
    listaAnidadaE20.style.marginTop = '10px';

    for (let i = 0; i < 3; i++) {
        const li = document.createElement('li');
        const span = document.createElement('span');
        
        span.textContent = "Nivel interno";
        span.style.fontWeight = 'bold';
        
        li.textContent = `Item ${i + 1} (E20): `;
        li.appendChild(span);
        
        listaAnidadaE20.appendChild(li);
    }

    document.body.appendChild(listaAnidadaE20);
    console.log("Ejercicio 20: Estructura anidada creada.");
    const contenedorP = document.getElementById('contenedorP'); // ID: contenedorP debe existir
//ejercicio 21
    if (contenedorP) {
        contenedorP.innerHTML = '<h4>Contenedor P (E21)</h4>';

        for (let i = 1; i <= 3; i++) {
            const p = document.createElement('p');
            p.textContent = `Párrafo E21 Nro ${i}`;
            contenedorP.appendChild(p);
        }

        const parrafosCreados = contenedorP.querySelectorAll('p');
        const segundoParrafoE21 = parrafosCreados[1]; 
        
        if (segundoParrafoE21) {
            segundoParrafoE21.remove(); 
            console.log("Ejercicio 21: Párrafos creados y el segundo eliminado.");
        } else {
            console.log("Ejercicio 21: Se crearon párrafos, pero no se pudo eliminar el segundo.");
        }
    } else {
        console.log("No se encontró el contenedor con id='contenedorP'.");
    }
//ejercicio 22
    const sectionE22 = document.getElementById('mixed-section');

    if (sectionE22) {
        const nuevoH2E22 = document.createElement('h2');
        nuevoH2E22.textContent = "Título nuevo (E22)";
        const nuevaPE22 = document.createElement('p');
        nuevaPE22.textContent = "Descripción generada (E22)";

        const listaFinalE22 = document.createElement('ul');
        for (let i = 1; i <= 3; i++) {
            const li = document.createElement('li');
            li.textContent = `Item E22 Nro ${i}`;
            listaFinalE22.appendChild(li);
        }
        const h2OriginalE22 = sectionE22.querySelector('h2'); 
        if (h2OriginalE22) {
            h2OriginalE22.remove(); 
        }

        sectionE22.prepend(nuevoH2E22, nuevaPE22, listaFinalE22);
        console.log("Ejercicio 22: Contenido de #mixed-section manipulado.");
    } else {
        console.log("No se encontró el contenedor con id='mixed-section'.");
    }

}); 