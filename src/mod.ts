import * as Cross from "@cross/log";

export {
    ConsoleLogger,
    FileLogger,
    LogTransportBase,
    type LogTransportBaseOptions,
    NewRelicLogger,
    Severity,
    SplunkHecLogger,
} from "@cross/log";

export let initialized = false;

export let log: Cross.Log;

export function init(options: init.Options = {}): void {
    initialized = true;
    log = new Cross.Log(options.transports);
}

export namespace init {
    export type Options = {
        transports?: Cross.LogTransportBase[] | undefined;
    };

    export function once(options: Options = {}): void {
        if (initialized) return;
        return init(options);
    }
}
