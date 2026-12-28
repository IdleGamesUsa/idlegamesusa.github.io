/*
  ============================================================
  DOLAN MK SEASON 1 - LEAGUE DATA
  ============================================================
  This is the ONLY file you need to edit.
  Standings, team records and schedule results are all worked
  out automatically from what is written here.

  HOW TO ENTER A RESULT
  ---------------------
  Find the race in "schedule" below. Change   winner: null
  to the name of the winner in quotes, for example:
        winner: "Mike"
  The name must be one of the two racers in that race.
  To undo a result, set it back to   winner: null

  HOW TO RENAME A TEAM
  --------------------
  Change the "teamName" for that person below, e.g.
        teamName: "Turbo Toads"
  Keep the "name" the same, because the schedule uses it.

  HOW POINTS WORK
  ---------------
  Change the numbers in "scoring" below.
  ============================================================
*/

window.LEAGUE = {
  title: "Dolan MK Season 1",

  scoring: {
    pointsPerWin: 1,
    pointsPerLoss: 0
  },

  teams: [
    { name: "Mike",    teamName: "Team Mike",    color: "#e52521", emoji: "🔴" },
    { name: "Jenna",   teamName: "Team Jenna",   color: "#f06292", emoji: "🌸" },
    { name: "Bri",     teamName: "Team Bri",     color: "#1e88e5", emoji: "🔵" },
    { name: "Kayden",  teamName: "Team Kayden",  color: "#43a047", emoji: "🟢" },
    { name: "Johnnie", teamName: "Team Johnnie", color: "#fb8c00", emoji: "🟠" }
  ],

  // Schedule from Research Bot's 16-week league plan. Each week runs Monday to Sunday.
  schedule: [
    { week: 1, races: [
      { a: "Mike", b: "Kayden", track: "Cheep Cheep Falls", winner: null },
      { a: "Mike", b: "Bri", track: "Moo Moo Meadows", winner: null },
      { a: "Jenna", b: "Johnnie", track: "Choco Mountain", winner: null },
      { a: "Jenna", b: "Bri", track: "Bowser's Castle", winner: null },
      { a: "Kayden", b: "Johnnie", track: "Rainbow Road", winner: null }
    ] },
    { week: 2, races: [
      { a: "Jenna", b: "Bri", track: "Shy Guy Bazaar", winner: null },
      { a: "Mike", b: "Bri", track: "Airship Fortress", winner: null },
      { a: "Jenna", b: "Johnnie", track: "DK Pass", winner: null },
      { a: "Mike", b: "Kayden", track: "Great ? Block Ruins", winner: null },
      { a: "Kayden", b: "Johnnie", track: "Acorn Heights", winner: null }
    ] },
    { week: 3, races: [
      { a: "Bri", b: "Kayden", track: "DK Spaceport", winner: null },
      { a: "Kayden", b: "Johnnie", track: "Shy Guy Bazaar", winner: null },
      { a: "Mike", b: "Jenna", track: "Sky-High Sundae", winner: null },
      { a: "Jenna", b: "Johnnie", track: "Dry Bones Burnout", winner: null },
      { a: "Mike", b: "Bri", track: "Rainbow Road", winner: null }
    ] },
    { week: 4, races: [
      { a: "Mike", b: "Jenna", track: "Crown City", winner: null },
      { a: "Kayden", b: "Johnnie", track: "Whistlestop Summit", winner: null },
      { a: "Mike", b: "Kayden", track: "Desert Hills", winner: null },
      { a: "Jenna", b: "Bri", track: "Faraway Oasis", winner: null },
      { a: "Bri", b: "Johnnie", track: "Great ? Block Ruins", winner: null }
    ] },
    { week: 5, races: [
      { a: "Jenna", b: "Johnnie", track: "DK Spaceport", winner: null },
      { a: "Mike", b: "Bri", track: "DK Pass", winner: null },
      { a: "Bri", b: "Kayden", track: "Koopa Troopa Beach", winner: null },
      { a: "Mike", b: "Johnnie", track: "Faraway Oasis", winner: null },
      { a: "Jenna", b: "Kayden", track: "Peach Beach", winner: null }
    ] },
    { week: 6, races: [
      { a: "Bri", b: "Kayden", track: "Wario Stadium", winner: null },
      { a: "Mike", b: "Johnnie", track: "Salty Salty Speedway", winner: null },
      { a: "Jenna", b: "Kayden", track: "Dino Dino Jungle", winner: null },
      { a: "Jenna", b: "Johnnie", track: "Moo Moo Meadows", winner: null },
      { a: "Mike", b: "Bri", track: "Toad's Factory", winner: null }
    ] },
    { week: 7, races: [
      { a: "Kayden", b: "Johnnie", track: "Airship Fortress", winner: null },
      { a: "Jenna", b: "Kayden", track: "Starview Peak", winner: null },
      { a: "Bri", b: "Johnnie", track: "Peach Beach", winner: null },
      { a: "Mike", b: "Jenna", track: "Dandelion Depths", winner: null },
      { a: "Mike", b: "Kayden", track: "Dry Bones Burnout", winner: null },
      { a: "Mike", b: "Bri", track: "Choco Mountain", winner: null }
    ] },
    { week: 8, races: [
      { a: "Jenna", b: "Bri", track: "Whistlestop Summit", winner: null },
      { a: "Bri", b: "Johnnie", track: "Starview Peak", winner: null },
      { a: "Bri", b: "Kayden", track: "Sky-High Sundae", winner: null },
      { a: "Mike", b: "Jenna", track: "Koopa Troopa Beach", winner: null },
      { a: "Jenna", b: "Kayden", track: "Peach Stadium", winner: null },
      { a: "Mike", b: "Johnnie", track: "Dino Dino Jungle", winner: null }
    ] },
    { week: 9, races: [
      { a: "Mike", b: "Johnnie", track: "Mario Bros. Circuit", winner: null },
      { a: "Bri", b: "Kayden", track: "Crown City", winner: null },
      { a: "Jenna", b: "Bri", track: "Desert Hills", winner: null },
      { a: "Kayden", b: "Johnnie", track: "Wario Shipyard", winner: null },
      { a: "Jenna", b: "Johnnie", track: "Cheep Cheep Falls", winner: null },
      { a: "Mike", b: "Jenna", track: "Mario Circuit", winner: null }
    ] },
    { week: 10, races: [
      { a: "Jenna", b: "Bri", track: "Salty Salty Speedway", winner: null },
      { a: "Bri", b: "Johnnie", track: "Dandelion Depths", winner: null },
      { a: "Mike", b: "Kayden", track: "Boo Cinema", winner: null },
      { a: "Jenna", b: "Kayden", track: "Toad's Factory", winner: null },
      { a: "Mike", b: "Johnnie", track: "Bowser's Castle", winner: null },
      { a: "Kayden", b: "Johnnie", track: "Mario Circuit", winner: null }
    ] },
    { week: 11, races: [
      { a: "Mike", b: "Jenna", track: "Shy Guy Bazaar", winner: null },
      { a: "Jenna", b: "Kayden", track: "DK Pass", winner: null },
      { a: "Mike", b: "Johnnie", track: "Koopa Troopa Beach", winner: null },
      { a: "Kayden", b: "Johnnie", track: "Faraway Oasis", winner: null },
      { a: "Bri", b: "Kayden", track: "Dry Bones Burnout", winner: null },
      { a: "Jenna", b: "Bri", track: "Acorn Heights", winner: null }
    ] },
    { week: 12, races: [
      { a: "Bri", b: "Kayden", track: "Mario Bros. Circuit", winner: null },
      { a: "Bri", b: "Johnnie", track: "Wario Stadium", winner: null },
      { a: "Mike", b: "Jenna", track: "Airship Fortress", winner: null },
      { a: "Mike", b: "Kayden", track: "Dandelion Depths", winner: null },
      { a: "Jenna", b: "Bri", track: "Boo Cinema", winner: null },
      { a: "Jenna", b: "Johnnie", track: "Toad's Factory", winner: null }
    ] },
    { week: 13, races: [
      { a: "Jenna", b: "Johnnie", track: "Crown City", winner: null },
      { a: "Mike", b: "Johnnie", track: "Starview Peak", winner: null },
      { a: "Bri", b: "Johnnie", track: "Peach Stadium", winner: null },
      { a: "Mike", b: "Kayden", track: "Peach Beach", winner: null },
      { a: "Jenna", b: "Kayden", track: "Choco Mountain", winner: null },
      { a: "Bri", b: "Kayden", track: "Mario Circuit", winner: null }
    ] },
    { week: 14, races: [
      { a: "Jenna", b: "Kayden", track: "Mario Bros. Circuit", winner: null },
      { a: "Bri", b: "Johnnie", track: "Desert Hills", winner: null },
      { a: "Mike", b: "Bri", track: "Wario Shipyard", winner: null },
      { a: "Mike", b: "Johnnie", track: "Peach Stadium", winner: null },
      { a: "Mike", b: "Kayden", track: "Salty Salty Speedway", winner: null },
      { a: "Jenna", b: "Bri", track: "Great ? Block Ruins", winner: null }
    ] },
    { week: 15, races: [
      { a: "Mike", b: "Bri", track: "DK Spaceport", winner: null },
      { a: "Mike", b: "Jenna", track: "Wario Stadium", winner: null },
      { a: "Jenna", b: "Johnnie", track: "Wario Shipyard", winner: null },
      { a: "Bri", b: "Johnnie", track: "Boo Cinema", winner: null },
      { a: "Kayden", b: "Johnnie", track: "Moo Moo Meadows", winner: null },
      { a: "Mike", b: "Kayden", track: "Bowser's Castle", winner: null }
    ] },
    { week: 16, races: [
      { a: "Mike", b: "Bri", track: "Whistlestop Summit", winner: null },
      { a: "Mike", b: "Johnnie", track: "Sky-High Sundae", winner: null },
      { a: "Bri", b: "Kayden", track: "Dino Dino Jungle", winner: null },
      { a: "Bri", b: "Johnnie", track: "Cheep Cheep Falls", winner: null },
      { a: "Mike", b: "Jenna", track: "Acorn Heights", winner: null },
      { a: "Jenna", b: "Kayden", track: "Rainbow Road", winner: null }
    ] }
  ]
};
