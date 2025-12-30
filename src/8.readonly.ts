const nums: ReadonlyArray<number> = [1, 2, 3];
// nums.push(4);

const fruits: readonly string[] = ['apple', 'banana', 'orange']
// fruits.push("grapes")

const colors = ['red', 'green', 'blue'] as const
// colors.push("yellow")