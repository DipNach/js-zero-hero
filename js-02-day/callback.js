function repeatNTimes(n, action, done) {
    let count = 0;
  
    function step() {
      if (count < n) {
        action(count);          // do something each time
        count++;
        setTimeout(step, 2000);  // wait, then do next
      } else {
        done();                 // finished all iterations
      }
    }
  
    step();                     // kick off the chain
  }
  
  repeatNTimes(
    3,
    (count) => console.log("Action at i =", count),
    ()  => console.log("All done!")
  );