import "reflect-metadata";

export function Injectable() {
  return (target: any) => {
    Reflect.defineMetadata("injectable", true, target);
  };
}

export function Component() {
  return (target: any) => {
    Reflect.defineMetadata("component", true, target);
  };
}

export function Inject(token: any) {
  return (
    target: any,
    propertyKey: string | symbol | undefined,
    parameterIndex: number,
  ) => {
    const existingInjectTokens: any[] =
      Reflect.getOwnMetadata("inject:tokens", target) || {};
    existingInjectTokens[parameterIndex] = token;
    Reflect.defineMetadata("inject:tokens", existingInjectTokens, target);
  };
}

export function Optional() {
  return (
    target: any,
    propertyKey: string | symbol | undefined,
    parameterIndex: number,
  ) => {
    const existingOptionalParams: number[] =
      Reflect.getOwnMetadata("optional:params", target) || [];
    existingOptionalParams.push(parameterIndex);
    Reflect.defineMetadata("optional:params", existingOptionalParams, target);
  };
}
