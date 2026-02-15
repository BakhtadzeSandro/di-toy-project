import "reflect-metadata";
import { Injectable, Component, Inject, Optional } from "./decorators.js";
import { Config, CONFIG_TOKEN } from "./config.token.js";

@Injectable()
class UserService {
  id = Math.random();

  constructor(@Inject(CONFIG_TOKEN) private config: Config) {
    console.log(this.config, "config");
  }
  logRandom() {
    console.log(this.id);
  }
}

@Injectable()
class BaxtoService {
  name = "Baxto";
  constructor() { }
  logName() {
    console.log(this.name);
  }
}

@Component()
class UserComponent {
  private user: UserService;
  private baxto: BaxtoService;
  constructor(user: UserService, @Optional() baxto: BaxtoService) {
    this.baxto = baxto;
    this.user = user;
    this.user.logRandom();
    this.baxto.logName();
  }
}

@Component()
class RoleComponent {
  private user: UserService;
  private baxto: BaxtoService;
  constructor(user: UserService, @Optional() baxto: BaxtoService) {
    this.baxto = baxto;
    this.user = user;
    this.user.logRandom();
    this.baxto.logName();
  }
}

class Injector {
  private _container = new Map();
  private _providers: any[] = [];

  constructor(providers: any[]) {
    this._providers = providers;
    this._providers.forEach((provider) => {
      if (provider.provide && provider.useValue) {
        this._container.set(provider.provide, provider.useValue);
      } else if (provider.provide && provider.useClass) {
        const instance = this.resolve(provider.useClass);
        this._container.set(provider.provide, instance);
      } else {
        const instance = this.resolve(provider);
        this._container.set(provider, instance);
      }
    });
  }

  private resolve(target: any): any {
    const tokens = Reflect.getMetadata("design:paramtypes", target) || [];
    const injections = Reflect.getOwnMetadata("inject:tokens", target) || {};
    const optionalParams =
      Reflect.getOwnMetadata("optional:params", target) || [];

    const resolvedInjections = tokens.map((token: any, index: number) => {
      const actualToken = injections[index] || token;
      const isOptional = optionalParams.includes(index);

      return this.get(actualToken, isOptional);
    });

    return new target(...resolvedInjections);
  }

  get(token: any, optional: boolean = false) {
    if (this._container.has(token)) {
      return this._container.get(token);
    }
    if (optional) {
      console.log(`${token} was optional and not found`);
      return null;
    }

    throw new Error(`NullInjector: Service ${token} not found.`);
  }
}

const injector = new Injector([
  { provide: CONFIG_TOKEN, useValue: { apiUrl: "my-api.com" } },
  UserService,
  BaxtoService,
]);

const userComponent = (injector as any).resolve(UserComponent);
const roleComponent = (injector as any).resolve(RoleComponent);
