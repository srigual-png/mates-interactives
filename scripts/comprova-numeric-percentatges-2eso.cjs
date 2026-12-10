(async()=>{
  await require('./comprova-numeric-topic-ui-2eso.cjs').run('percentatges');
  await require('./comprova-cobertura-percentatges-2eso.cjs').run();
})().catch(error=>{console.error(error);process.exitCode=1;});
