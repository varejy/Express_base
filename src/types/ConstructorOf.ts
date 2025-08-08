export type ConstructorOf<Instance, Arguments extends any[] = []> = {
  new (...args: Arguments): Instance
}
