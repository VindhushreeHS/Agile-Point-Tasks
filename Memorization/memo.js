function square(n) {
  console.log('Calculating...');
  return n * n;
}

function memoSquare(fun) {
  let cache = {};

  return function (n) {
    if (n in cache) {
      console.log('From cache');
      return cache[n];
    } else {
      let result = square(n); // ✅ reuse original function
      cache[n] = result;
      return result;
    }
  };
}
const memoizedSquare = memoSquare(square);

console.log(memoizedSquare(5));
console.log(memoizedSquare(5));







function add(a, b) {
  console.log('Calculating....');
  return a + b;
}

function memorize(fun) {
  let cache = {};

  return function (...args) {
    // let key = args.join(',');
    let key = JSON.stringify(args);
    if (key in cache) {
      console.log('Fetching fron the cache....');
      return cache[key];
    } else {
      console.log('Use funtion Square....');
      let result = add(...args);
      cache[key] = result;
      return result;
    }
  };
}

const memo = memorize(add);

console.log(memo(5, 3));
console.log(memo(5, 3));








function add2() {
  var sum = 0;

  for(var i = 0; i < arguments.length; i++){
    sum += arguments[i];
  }
  return sum;
}


function memorizeES5(fn){

  let cache = {};

  return function(){
    var args = Array.prototype.slice.call(arguments);
    var key = args.join(',');

    // var key = JSON.stringify(arguments);
    if(key in cache){
      console.log("From cache");
      return cache[key];
    }
    else{
      console.log("Calculating...");
      var result = fn.apply(this, args);
      cache[key] = result;
      return result;
    }
  };
}

const memoES5 = new memorizeES5(add2);
console.log(memoES5(1, 2, 3, 4));
console.log(memoES5(1, 2, 3, 4));



var perform = document.getElementById('perform');

var memorize = (function () {
  var result = null;
  var tempDependencies = null;

  return function (fn, dependencies) {
    if (tempDependencies === null ||
        JSON.stringify(dependencies) !== tempDependencies) {

      result = fn.apply(this, dependencies);
      tempDependencies = JSON.stringify(dependencies);
    }

    return result;
  };

})();

perform.addEventListener('click', function () {

  var finalResult = memorize(function (a, b) {
    var res = a + b;
    return res;
  }, [1, 2]);

  console.log(finalResult);
});