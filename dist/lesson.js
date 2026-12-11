const vocabulary=[
['🧭','North Pole','Polo Norte'],['🍬','candy cane','bastón de caramelo'],['🛷','sleigh','trineo'],['🌾','hay','heno'],['🧸','toy','juguete'],['🧒','boy','niño'],['🎅','St. Nick','Papá Noel'],['🦘','pogo stick','palo saltarín'],['🧝','elf','duende'],['📚','shelf','repisa'],['🦌','reindeer','reno'],['✈️','plane','avión'],['💌','dear','querido o querida'],['🐝','bee','abeja'],['🎄','tree','árbol'],['✨','decorate','decorar']
];
const scenes=[
 ['🛷','sleigh','hay','Picture a sled built from dry grass.','Imagina un trineo hecho de hierba seca.','say and play','say y play'],
 ['🧸','toy','boy','Picture a plaything that becomes a real child.','Imagina un juguete que se convierte en un niño de verdad.','joy','joy'],
 ['🎅','Nick','stick','Picture Santa bouncing up and down.','Imagina a Papá Noel dando saltitos.','trick','trick'],
 ['🧝','elf','shelf','Picture a tiny helper high up near the books.','Imagina a un pequeño ayudante sentado arriba, cerca de los libros.','self','self'],
 ['🦌','reindeer','dear','Picture a reindeer zooming through the air. Listen for the rhyme at the very end, not in “plane.”','Imagina un reno volando por el aire. Fíjate en la última palabra de la pregunta: «plane» no es la que rima.','near','near'],
 ['🐝','bee','tree','Picture a tiny bee hanging decorations on branches.','Imagina a una abejita colgando adornos de las ramas.','see','see']
];
const quiz=[
 ['Which picture shows a sleigh?','¿Qué dibujo muestra un trineo?',['🛷','🦌','🐝'],0,'A sleigh is a sled that can glide over snow.','Un trineo puede deslizarse sobre la nieve.'],
 ['Which word rhymes with toy?','¿Qué palabra rima con toy?',['tree','boy','hay'],1,'Toy and boy end in the same sound.','Toy y boy tienen el mismo sonido al final.'],
 ['Where do the books go?','¿Dónde van los libros?',['plane','sleigh','shelf'],2,'A shelf holds books.','Una repisa sirve para poner libros.'],
 ['Listen: which word rhymes with reindeer?','Escucha: ¿qué palabra rima con reindeer?',['dear','plane','bee'],0,'Reindeer and dear share the final sound.','Reindeer y dear comparten el sonido final.'],
 ['Choose the scene with the bee.','Escoge la escena de la abeja.',['🧝 + 📚','🛷 + 🌾','🐝 + 🎄'],2,'The bee decorates a tree.','La abeja decora un árbol.'],
 ['What comes right after the toy scene?','¿Qué escena viene justo después de la del juguete?',['🐝 Bee','🎅 St. Nick','🦌 Reindeer'],1,'St. Nick bounces on a pogo stick.','Papá Noel salta con un palo saltarín.']
];
const passages={
  'intro-en':'Welcome to the North Pole! Today you’ll learn the names of snowy things, listen for rhyming sounds, and sing along. Start by saying one word you already know. Now get ready to listen!',
  'intro-es':'¡Bienvenida a la misión del Polo Norte! Hoy vas a aprender palabras en inglés, descubrir rimas y cantar. Antes de empezar, mira el paisaje e imagina algo que podrías encontrar en la nieve.',
  'rhyme-en':'A rhyme is like an echo at the end of two words. Listen: bee, tree. They both end with the ee sound. Say both words, then clap when you hear the matching sound.',
  'rhyme-es':'Una rima es como un eco al final de dos palabras. No tienes que mirar cómo se escriben. Escucha el final de las palabras y da una palmada cuando suenen igual.',
  'sing-en':'First, listen without singing. Next, try joining in each time you hear the title. Then use the six pictures as memory clues. Finally, try singing along without looking at the pictures.',
  'sing-es':'Primero escucha sin cantar. En la segunda vuelta, canta cada vez que oigas el título. Después usa los seis dibujos como pistas para recordar el orden. Al final, intenta cantar sin mirar los dibujos.'
};
if(typeof module==='object') module.exports={vocabulary,scenes,quiz,passages};
