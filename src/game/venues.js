// The venues: where tonight's event is held. Scenery, not math.
//
// Each venue sets the mountain's look — its trees, light, snow and weather —
// and the four billed as Majors get the bigger presentation. None of them
// changes what a round pays: every result, and so every prize, comes from
// the Rollerz platform's Single Shot engine (see rollerz.js). The paytables
// these venues used to carry were the game's own odds, and the game no longer
// has any.

// Ordered low hype -> maximum hype. Venues are invented; regions are real.
export const EVENTS = [
  {
    id: 'vermont', theme: 'vermont', nation: '🇺🇸', flag: '🍁',
    name: 'Maple Ridge Classic', place: 'Stowe Valley, Vermont',
    tag: 'Hometown corduroy under the hardwoods',
  },
  {
    id: 'quebec', theme: 'quebec', nation: '🇨🇦', flag: '⚜️',
    name: 'Coupe Cap Boréal', place: 'Laurentides, Québec',
    tag: 'Boreal spruce and boilerplate ice',
  },
  {
    id: 'colorado', theme: 'colorado', nation: '🇺🇸', flag: '🏔️',
    name: 'Ironpeak Open', place: 'Roaring Fork, Colorado',
    tag: 'High-altitude bluebird racing',
  },
  {
    id: 'utah', theme: 'utah', nation: '🇺🇸', flag: '🎿',
    name: 'Powder Crown Invitational', place: 'Little Cloud Canyon, Utah',
    tag: 'The greatest snow on earth, allegedly',
  },
  {
    id: 'bc', theme: 'bc', nation: '🇨🇦', flag: '🌲',
    name: 'Ravenspire Backcountry Cup', place: 'Coast Range, British Columbia',
    tag: 'Cedar giants and coastal mist',
  },
  {
    id: 'chile', major: true, theme: 'chile', nation: '🇨🇱', flag: '🌋',
    name: 'Volcán Blanco Grand Prix', place: 'Andes Centrales, Chile',
    tag: 'Treeless, ruthless, above the clouds',
  },
  {
    id: 'nz', major: true, theme: 'nz', nation: '🇳🇿', flag: '🥝',
    name: 'Black Range Masters', place: 'Southern Alps, New Zealand',
    tag: 'Tussock, schist and southern speed',
  },
  {
    id: 'swiss', major: true, theme: 'swiss', nation: '🇨🇭', flag: '🇨🇭',
    name: 'Silberhorn Super‑G', place: 'Wallis, Switzerland',
    tag: 'Glacier ice and world-tour prestige',
  },
  {
    id: 'japan', major: true, theme: 'japan', nation: '🇯🇵', flag: '🏮',
    name: 'Yukiakari Night Session', place: 'Hokkaidō, Japan',
    tag: 'Midnight powder under the lanterns — the big one',
  },
];
