// Starting data, copied from the database
const SEED = {
 "Anime": [
  {
   "anime_id": 1,
   "title": "Naruto",
   "genre": "Action",
   "rating": 8.0
  },
  {
   "anime_id": 2,
   "title": "Attack on Titan",
   "genre": "Action",
   "rating": 9.5
  },
  {
   "anime_id": 3,
   "title": "One Piece",
   "genre": "Adventure",
   "rating": 9.4
  },
  {
   "anime_id": 4,
   "title": "Demon Slayer: Kimetsu no Yaiba",
   "genre": "Action",
   "rating": 9.3
  },
  {
   "anime_id": 5,
   "title": "My Hero Academia",
   "genre": "Superhero",
   "rating": 8.8
  },
  {
   "anime_id": 6,
   "title": "Fullmetal Alchemist: Brotherhood",
   "genre": "Fantasy",
   "rating": 9.7
  },
  {
   "anime_id": 7,
   "title": "Jujutsu Kaisen",
   "genre": "Action",
   "rating": 9.2
  },
  {
   "anime_id": 8,
   "title": "Tokyo Ghoul",
   "genre": "Horror",
   "rating": 8.0
  },
  {
   "anime_id": 9,
   "title": "Death Note",
   "genre": "Mystery",
   "rating": 9.6
  },
  {
   "anime_id": 10,
   "title": "Hunter x Hunter",
   "genre": "Adventure",
   "rating": 9.4
  },
  {
   "anime_id": 11,
   "title": "To Be Hero x",
   "genre": "Action",
   "rating": 8.7
  },
  {
   "anime_id": 12,
   "title": "Black Clover",
   "genre": "Magic",
   "rating": 8.5
  },
  {
   "anime_id": 13,
   "title": "Chainsaw Man",
   "genre": "Action",
   "rating": 9.1
  },
  {
   "anime_id": 36,
   "title": "Pokemon",
   "genre": "Action",
   "rating": 7.0
  },
  {
   "anime_id": 37,
   "title": "Undead Unluck",
   "genre": "Action",
   "rating": 8.5
  }
 ],
 "Character": [
  {
   "character_id": 1,
   "name": "Naruto Uzumaki",
   "role": "Main",
   "anime_id": 1
  },
  {
   "character_id": 2,
   "name": "Sasuke Uchiha",
   "role": "Main",
   "anime_id": 1
  },
  {
   "character_id": 3,
   "name": "Eren Yeager",
   "role": "Main",
   "anime_id": 2
  },
  {
   "character_id": 4,
   "name": "Mikasa Ackerman",
   "role": "Main",
   "anime_id": 2
  },
  {
   "character_id": 5,
   "name": "Monkey D. Luffy",
   "role": "Main",
   "anime_id": 3
  },
  {
   "character_id": 6,
   "name": "Roronoa Zoro",
   "role": "Main",
   "anime_id": 3
  },
  {
   "character_id": 7,
   "name": "Tanjiro Kamado",
   "role": "Main",
   "anime_id": 4
  },
  {
   "character_id": 8,
   "name": "Nezuko Kamado",
   "role": "Main",
   "anime_id": 4
  },
  {
   "character_id": 9,
   "name": "Izuku Midoriya",
   "role": "Main",
   "anime_id": 5
  },
  {
   "character_id": 10,
   "name": "Katsuki Bakugo",
   "role": "Main",
   "anime_id": 5
  },
  {
   "character_id": 11,
   "name": "Edward Elric",
   "role": "Main",
   "anime_id": 6
  },
  {
   "character_id": 12,
   "name": "Alphonse Elric",
   "role": "Main",
   "anime_id": 6
  },
  {
   "character_id": 13,
   "name": "Yuji Itadori",
   "role": "Main",
   "anime_id": 7
  },
  {
   "character_id": 14,
   "name": "Megumi Fushiguro",
   "role": "Main",
   "anime_id": 7
  },
  {
   "character_id": 15,
   "name": "Ken Kaneki",
   "role": "Main",
   "anime_id": 8
  },
  {
   "character_id": 16,
   "name": "Touka Kirishima",
   "role": "Main",
   "anime_id": 8
  },
  {
   "character_id": 17,
   "name": "Light Yagami",
   "role": "Main",
   "anime_id": 9
  },
  {
   "character_id": 18,
   "name": "L Lawliet",
   "role": "Main",
   "anime_id": 9
  },
  {
   "character_id": 19,
   "name": "Gon Freecss",
   "role": "Main",
   "anime_id": 10
  }
 ],
 "PowerSystem": [
  {
   "power_id": 1,
   "name": "Rasengan",
   "origin": "Hidden Leaf Village",
   "anime_id": 1,
   "character_id": 1
  },
  {
   "power_id": 2,
   "name": "Chidori",
   "origin": "Hidden Leaf Village",
   "anime_id": 1,
   "character_id": 2
  },
  {
   "power_id": 3,
   "name": "Titan Shifting",
   "origin": "Eldian Lineage",
   "anime_id": 2,
   "character_id": 3
  },
  {
   "power_id": 4,
   "name": "Combat Skill",
   "origin": "Training Regiment",
   "anime_id": 2,
   "character_id": 4
  },
  {
   "power_id": 5,
   "name": "Gum-Gum Fruit",
   "origin": "Devil Fruit Tree",
   "anime_id": 3,
   "character_id": 5
  },
  {
   "power_id": 6,
   "name": "Swordsmanship",
   "origin": "Roronoa Clan Tradition",
   "anime_id": 3,
   "character_id": 6
  },
  {
   "power_id": 7,
   "name": "Water Breathing",
   "origin": "Urokodaki School",
   "anime_id": 4,
   "character_id": 7
  },
  {
   "power_id": 8,
   "name": "Demon Blood Power",
   "origin": "Demon Realm",
   "anime_id": 4,
   "character_id": 8
  },
  {
   "power_id": 9,
   "name": "One For All",
   "origin": "Quirk Lineage",
   "anime_id": 5,
   "character_id": 9
  },
  {
   "power_id": 10,
   "name": "Explosion Quirk",
   "origin": "Bakugo Family",
   "anime_id": 5,
   "character_id": 10
  },
  {
   "power_id": 11,
   "name": "Alchemy",
   "origin": "Amestrian Knowledge",
   "anime_id": 6,
   "character_id": 11
  },
  {
   "power_id": 12,
   "name": "Cursed Energy",
   "origin": "Cursed World",
   "anime_id": 7,
   "character_id": 13
  },
  {
   "power_id": 13,
   "name": "Cursed Techniques",
   "origin": "Cursed World",
   "anime_id": 7,
   "character_id": 14
  },
  {
   "power_id": 14,
   "name": "Kagune",
   "origin": "Ghoul Lineage",
   "anime_id": 8,
   "character_id": 15
  },
  {
   "power_id": 15,
   "name": "Death Note",
   "origin": "Shinigami Realm",
   "anime_id": 9,
   "character_id": 17
  },
  {
   "power_id": 16,
   "name": "Investigation Skill",
   "origin": "Human Training",
   "anime_id": 9,
   "character_id": 18
  },
  {
   "power_id": 17,
   "name": "Nen",
   "origin": "Nen Tradition",
   "anime_id": 10,
   "character_id": 19
  }
 ]
};
