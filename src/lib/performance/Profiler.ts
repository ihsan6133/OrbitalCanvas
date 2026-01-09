type ProfileEntry = {
    totalTime: number;
    count: number;
    maxSamples: number;
    done: boolean;
};

class Profiler {
    private sections = new Map<string, ProfileEntry>();

    measure(
        name: string,
        fn: () => void,
        maxSamples = 1000
    ) {
        let entry = this.sections.get(name);

        if (!entry) {
            entry = {
                totalTime: 0,
                count: 0,
                maxSamples,
                done: false
            };
            this.sections.set(name, entry);
        }

        if (entry.done) {
            fn(); // still execute, just don’t measure
            return;
        }

        const start = performance.now();
        fn();
        const elapsed = performance.now() - start;

        entry.totalTime += elapsed;
        entry.count++;

        if (entry.count === entry.maxSamples) {
            console.log(
                `${name}: ${(entry.totalTime / entry.maxSamples).toFixed(3)} ms avg ` +
                `(${entry.maxSamples} samples)`
            );
            entry.done = true;
        }
    }

    reset(name?: string) {
        if (name) {
            this.sections.delete(name);
        } else {
            this.sections.clear();
        }
    }
}

export const profiler = new Profiler();