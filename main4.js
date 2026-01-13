let tot = 44;
let xfila = 6;
 
let file = Math.round (tot / xfila);
console.log(file);

let avanzo = tot % xfila
console.log(avanzo);

let y = 8 * xfila;
console.log(y);

let gattimancanti =  y - tot;
console.log(gattimancanti);

console.log(`Ci sono ${file} file di gatti e ne mancano ${gattimancanti} per una nuova fila, con un avanzo di ${avanzo}.`);


