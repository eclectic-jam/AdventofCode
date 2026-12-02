const fs = require('fs');

fs.readFile('day1.txt', 'utf8', (err, data) => {
  if(err){
    console.error(err);
    exit(1);
  }

  const count = new Map();

  data.split('\n').forEach((id) => {
    count.set(id, (count.get(id) || 0) + 1);
  });

  const sorted = [...count.entries()].sort((a, b) =>b[1] - a[1]);
  console.log(sorted);

  console.log("The three ids which occur the most frequently are:\n");
  console.log(`${sorted[0][0]}: ${sorted[0][1]}`);
  console.log(`${sorted[1][0]}: ${sorted[1][1]}`);
  console.log(`${sorted[2][0]}: ${sorted[2][1]}`);

  console.log("The three ids multiplied together are:\n");
  var mult = Number(sorted[0][0]) * Number(sorted[1][0]) * Number(sorted[2][0]);
  console.log(mult);

  const len = sorted.length;
  console.log("The three ids which occur the least frequently are:\n");
  console.log(`${sorted[len-1][0]}: ${sorted[len-1][1]}`);
  console.log(`${sorted[len-2][0]}: ${sorted[len-2][1]}`);
  console.log(`${sorted[len-3][0]}: ${sorted[len-3][1]}`);

  mult = Number(sorted[len-1][0]) * Number(sorted[len-2][0]) * Number(sorted[len-3][0]);

  console.log(mult);



});