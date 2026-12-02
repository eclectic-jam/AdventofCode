const fs = require('fs');

const path = 'roygbv';

console.log(process.cwd());

fs.readFile('./day2/input.txt', 'utf8', (err, data) => {
  if(err){
    console.error(err);
    exit(1);
  }

  var colorInput = parseInstructions(data);

  result = maxDistance(colorInput, data.length);

  console.log(`Distance travelled: ${result}`);
});

function maxDistance(colorMap, instructionCount){
  var distance = 0;

  var pos = 0;

  for(i = 0; i < instructionCount; i++){
    if(colorMap.get(pos) > 0){
      colorMap.set(pos, colorMap.get(pos) - 1);
      distance += path.length;
    } else {
      newPos = reducePosition(pos);
      while(true){
        if(colorMap.get(newPos) > 0){
          colorMap.set(newPos, colorMap.get(newPos) - 1);
          distance += calc_distance(pos, newPos);
          pos = newPos;
          break;
        }else{
          newPos = reducePosition(newPos);
        }
      }
    }
  }

  return distance;


}

function reducePosition(pos) {
  if(pos == 0 ){
    return path.length - 1;
  }else{
    return pos - 1;
  }
}

function calc_distance(a, b){
  if(a == b){
    return path.length;
  }else if (a < b){
    return b - a;
  } else {
    return path.length - (a - b);
  }
}

function parseInstructions(instruction){
  const inst = new Map();
  for(const char in path){
    inst.set(Number(char), 0);
  }

  for(const char of instruction){
    inst.set(path.indexOf(char), inst.get(path.indexOf(char))+1);
  }

  return inst;
}

function findDistance(instruction){
  var distance = 0;
  var currentPos = 0;

  for(const pos of instruction){
    if(pos == path[currentPos]){
      distance += 6;
    } else {
      while(pos != path[currentPos]){
        distance++;
        currentPos++;
        if(currentPos == path.length){
          currentPos = 0;
        }
      }
    }

  }

  return distance;
}