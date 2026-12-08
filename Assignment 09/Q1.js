function variableScopeExample() {
    if (true) {
        var functionScoped = "I am visible throughout the entire function.";
        let blockScoped = "I am only visible inside this if-block.";
        const blockScopedConst = "I am also only visible inside this if-block.";
    }

    console.log(functionScoped); // Output: "I am visible throughout the entire function."

    try {
        console.log(blockScoped); // ReferenceError: blockScoped is not defined
    } catch (e) {
        console.log("ReferenceError:", e.message);
    }

    try {
        console.log(blockScopedConst); // ReferenceError: blockScopedConst is not defined
    } catch (e) {
        console.log("ReferenceError:", e.message);
    }
}

variableScopeExample();

// var  → Function Scope: accessible anywhere inside the function, ignores if/loop blocks.
// let  → Block Scope: only exists inside the nearest {}, value can be reassigned.
// const → Block Scope: only exists inside the nearest {}, value cannot be reassigned.
