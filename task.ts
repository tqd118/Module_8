// Factory Method

interface Product {
    execute(): string;
}

abstract class Creator {
    abstract factoryMethod(): Product;

    operation() {
        const product: Product = this.factoryMethod();
        return `creator ${product.execute()}`;
    }
}

class CreatorA extends Creator {
    factoryMethod(): Product {
        return {
            execute() {
                return "a";
            }
        };
    }
}

class CreatorB extends Creator {
    factoryMethod(): Product {
        return {
            execute() {
                return "b";
            }
        };
    }
}

// Singleton

class Singleton {
    static #instance: Singleton | null = null;
    public testData: string;

    private constructor(data: string) {
        this.testData = data
    }

    static getInstance(testData = "123"): Singleton {
        if (!Singleton.#instance) {
            Singleton.#instance = new Singleton(testData);
        }
        return Singleton.#instance;
    }
}

// Adapter

interface Target {
    request(): string;
}

class Adaptee {
    specificRequest() {
        return "target";
    }
}

class Adapter implements Target {
    #adaptee: Adaptee;

    constructor() {
        this.#adaptee = new Adaptee();
    }

    request() {
        return this.#adaptee.specificRequest();
    }
}

// Decorator

interface Component {
    operation(): string;
}

class BaseComponent implements Component {
    operation() {
        return "base";
    }
}

class Decorator implements Component {
    #wrapped: Component;
    constructor(component: Component) {
        this.#wrapped = component;
    }

    operation() {
        const res = this.#wrapped.operation();
        return `decorated ${res}`;
    }
}

// proxy

interface Subject {
    request(): string;
}

class RealSubject implements Subject {
    request() {
        return "Data";
    }
}

class ProxySubject implements Subject {
    #realSubject: RealSubject = new RealSubject();
    #cache: string | null = null;

    request() {
        if (!this.#cache) {
            this.#cache = this.#realSubject.request();
        }
        return this.#cache;
    }
}

// Iterator

interface CustomIterator<T> {
    next(): T | null;
}

class SomeIterator<T> implements CustomIterator<T> {
    #array: T[] = [];
    #index = 0;

    next(): T | null {
        if (this.#index < this.#array.length) {
            return this.#array[this.#index++];
        }
        return null;
    }
}

// Observer

interface ObserverFn {
    (data: string): void;
}

class ObservedSubject {
    #observers: ObserverFn[] = [];

    subscribe(fn: ObserverFn) {
        this.#observers.push(fn);
    }

    notify(data: string) {
        this.#observers.forEach((fn: ObserverFn) => {
            fn(data);
        });
    }
}

// State

interface State {
    handle(context: Context): void;
}

class Context {
    #state: State;

    constructor(initialState: State) {
        this.#state = initialState;
    }

    setState(state: State) {
        this.#state = state;
    }

    getState() {
        return this.#state;
    }

    request() {
        this.#state.handle(this);
    }
}

class State1 implements State {
    handle(context: Context) {
        context.setState(new State2());
    }
}

class State2 implements State {
    handle(context: Context) {
        context.setState(new State1());
    }
}