const invitados = [
  'Ana',
  'Carlos',
  'Cecilia',
  'Daniel',
  'Diana',
  'Eduardo',
  'Elena',
  'Fernanda'
];

const encontrarPareja = (lista) => {
  let inicio = 0;
  let siguiente = 1;

  while (siguiente < lista.length) {
    const inicialActual = lista[inicio][0].toLowerCase();
    const inicialSiguiente = lista[siguiente][0].toLowerCase();

    if (inicialActual === inicialSiguiente) {
      return [lista[inicio], lista[siguiente]];
    }

    inicio++;
    siguiente++;
  }

  return null;
};

const parejaEncontrada = encontrarPareja(invitados);

if (parejaEncontrada) {
  console.log('Primer par que puede sentarse junto:');
  console.log(parejaEncontrada);
} else {
  console.log('No se encontró ningún par de invitados con la misma inicial.');
}
