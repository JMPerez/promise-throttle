// Compiled by `npm run test:types` to check how the type definitions behave. It is never run
import PromiseThrottle = require('../index');

type Equal<A, B> = (<X>() => X extends A ? 1 : 2) extends (<X>() => X extends B ? 1 : 2) ? true : false;
function expectType<Expected>() {
  return <Actual>(_value: Actual, _same: Equal<Actual, Expected>) => {};
}

const throttle = new PromiseThrottle({ requestsPerSecond: 1 });

expectType<Promise<number>>()(throttle.add(async () => 1), true);
expectType<Promise<number>>()(throttle.add(() => 1), true);

// same type
expectType<Promise<number[]>>()(throttle.addAll([async () => 1, async () => 2]), true);
expectType<Promise<number[]>>()(throttle.addAll<number>([async () => 1]), true);

// readonly arrays
declare const creators: readonly (() => Promise<number>)[];
expectType<Promise<number[]>>()(throttle.addAll(creators, { weight: 2 }), true);

// different types
expectType<Promise<[number, string]>>()(throttle.addAll([() => Promise.resolve(1), () => Promise.resolve('a')]), true);

// @ts-expect-error a promise is not a function returning a promise
throttle.add(Promise.resolve(1));
// @ts-expect-error
throttle.addAll([Promise.resolve(1)]);
