// LeetCode - 2648. Generate Fibonacci Sequence
var fibGenerator = function* () {
  let a = 0;
  let b = 1;
  yield a;
  yield b;
  while (true) {
    let c = a + b;
    yield c;
    a = b;
    b = c;
  }
};

// We can call the fibGenerator.next.value() as much times as we want to produce the required sequence.
