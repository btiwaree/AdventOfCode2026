import { getDistance } from "./part-1.js";

// roygbv
const dict = {
  r: 6,
  v: 5,
  b: 4,
  g: 3,
  y: 2,
  o: 1,
};

function getMostProfitableDistance(program) {
  const programSplit = program.split("");
  let total = 6;

  const newArr = programSplit.sort((a, b) => {
    const diff = dict[b] - dict[a];

    return diff;
  });

  const sum = getDistance(newArr.join(""));

  return program.includes('r') ? sum + total : sum;
}

const program =
  "ggyogrvoogvorryrvgogovvggrggogoogoyvgggyggyyvoorggogovgggoovyrgvgrgvygvggyggogrorrogovvovoyvgoogvogygovygovovrvgyvooyooggvrgvogvroovgoggooygygrogooyvooygygogyyoyoorgvvvggorygoogggogovvyroggoggoggyggogrggyvggvvggoorggogvggorvrgvvoogoyrggyyyyyorrrvvvogygyvrvgovrgygyvgoovorgoyggvoygyrgggggyggogvoyggrgyggvogooorgvyogyoorgygggovgrvyooygoyorogggygyroororroygroyroygoryyogooggyygggyovgggoygyvrovvgrvgovoooorgggyvogvvvorvooggovoyyovyvgovvggovgvooooogorogogooygyovyvorgvoooooyoygvyyggggyogrvoyogogvgyrrvggygggyvgvggyggvggyyorrrgogogogvyyvvogyvoygyvyvvoyrrgvgvgggrgoyyoyygooggorooyrgorvooyrrygoogyroogggrorgggygogyoovgyrgyovgrvgovogryyvgygvgyvoggyrygyrgvooyoygvyrorvyoogrooyvyogogyyoggvgoorovovrgggoggvgyrggoygyggyrrgygvyoyooygrgvvgovgygoogvyrrgoovgvgryoggoggrogoyyrrvggogogoogrorovoooooyoyooooogrvgororyvoggrovrooogyvggrgorgygryvogvgogvooovoovggrggvgyvgyvyogoyovgvgogorvgvyovyryyggyggvgrovrvgvrgroyyrvrgyggygoygyvggrygoygogoggyvroygvgooryrgyyygyroygyovgo";

const answer = getMostProfitableDistance(program);
console.log("Answer:", answer);
