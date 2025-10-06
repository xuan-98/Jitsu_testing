import assert from 'assert';
export async function compareEqualStrings(softErrors: any, expect: string, actual: string, errorMessage: string) {
    try {
        assert.strictEqual(actual, expect, errorMessage);
    } catch (error) {
        softErrors.push((error as Error).message);
    }
    return softErrors;
}

export async function checkStringMatchRegex(softErrors: any, givenText: string, regexPattern: RegExp, errorMessage: string) {
    try {
        assert.match(givenText, regexPattern, errorMessage);
    } catch (error) {
        return (error as Error).message;
    }
    return softErrors;
}

export async function throwErrorIfHaveAnyError(softErrors: any) {
    if (softErrors.length > 0) {
        throw new Error(softErrors.join('\n'));
    }
}