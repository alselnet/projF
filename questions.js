 // Chaque réponse renvoie aux numéros de catégorie de result.js.
// "14g" et "14f" permettent de distinguer God of War de FF7.
const q = (question, ...answers) => ({
  question,
  answers: answers.map(([text, ...tags]) => ({
    text,
    tags: tags.map(String)
  })),
});

const QUESTIONS = [
  q("Une soirée libre. De quoi as-tu envie ?",
    ["Me plonger à fond dans une histoire", 1],
    ["Tester mes réflexes jusqu’à la victoire", 8, 10],
    ["Me détendre sans aucune pression", 13, 19]),

  q("Qu’est-ce qui te reste en tête après avoir fini un jeu ?",
    ["La musique", 2],
    ["Les personnages auxquels je me suis attaché", 4],
    ["Les secrets de son univers", 5]),

  q("Un bruit étrange résonne au fond d’un couloir sombre.",
    ["Mon cœur s’emballe, et j’adore ça", 3],
    ["Il faut absolument que je découvre d’où ça vient", 17],
    ["Je préfère sortir et construire quelque chose", 11, 19]),

  q("À quel jeu joues-tu en premier ?",
    ["Le grand titre dont tout le monde parle", 6],
    ["Une petite pépite indépendante", 7],
    ["Un jeu où je peux inventer ma façon de jouer", 11, 9]),

  q("Une immense montagne se dresse devant toi.",
    ["Je la gravis, une prise après l’autre", 18],
    ["Il y a sûrement un boss au sommet. Tant mieux.", 8, 15],
    ["Pourquoi est-elle là ? Laisse-moi réfléchir", 9, 17]),

  q("Quelles sensations doit procurer un combat ?",
    ["Des coups lourds et brutaux, au corps à corps", "14g", 10],
    ["Mener une équipe et passer d’un combattant à l’autre", "14f", 4],
    ["Comme un puzzle où je planifie chaque coup", 9]),

  q("Le destin de quelqu’un est entre tes mains.",
    ["Mes choix doivent changer l’histoire", 12, 16],
    ["Je préfère vivre une histoire bien écrite", 1, 4],
    ["Je peux juste partir naviguer et pêcher ?", 13, 18]),

  q("Qu’est-ce qui rend l’exploration intéressante ?",
    ["Devenir plus fort à chaque découverte", 15],
    ["Reconstituer une histoire ancienne", 5, 17],
    ["Les paysages paisibles et le voyage lui-même", 18, 13]),

  q("Choisis ton passe-temps idéal.",
    ["Diriger mon petit royaume ou mon repaire", 19, 12],
    ["Construire un combo qui casse le jeu", 11, 9],
    ["Un thriller qui me donne des frissons", 3, 1]),

  q("Enfin, ton prochain jeu doit absolument avoir…",
    ["De l’action spectaculaire et une superbe musique", 10, 2],
    ["Un vrai défi signé par un petit studio", 8, 7],
    ["Un univers assez riche pour l’étudier pendant des heures", 5, 16]),
];