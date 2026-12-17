async function sleep(millis) {
    return new Promise((resolve, reject) => {
        try {
            setTimeout(() => resolve(), millis)
        } catch (err) {
            reject(err)
        }
    })
}

async function sleep2(millis) {
    await new Promise(resolve => setTimeout(resolve, millis));
}

/*
let t = Date.now();
sleep(100).then(() => {
  console.log(Date.now() - t); // approximately 100
});
*/
